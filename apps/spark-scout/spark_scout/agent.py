"""The agent loop: send the conversation to Claude, run any tools it asks for, repeat until it answers."""

from datetime import date

import anthropic
from anthropic.lib.tools import BetaFunctionTool
from anthropic.types.beta import BetaMessage, BetaMessageParam, BetaToolResultBlockParam

from .prompts import system_prompt
from .settings import Settings
from .store import Store
from .tools import local_tools, web_tools

MAX_TOKENS = 16000
FALLBACK_BETA = "server-side-fallback-2026-07-01"


class Agent:
    def __init__(self, settings: Settings, client: anthropic.Anthropic | None = None) -> None:
        self.settings = settings
        self.client = client or anthropic.Anthropic()
        self.store = Store(settings.data_dir)
        self.tools = local_tools(self.store)
        self.tools_by_name: dict[str, BetaFunctionTool] = {tool.name: tool for tool in self.tools}
        self.history: list[BetaMessageParam] = []

    def ask(self, question: str) -> str:
        """Answer one question from the student. The full conversation is kept for follow-up questions."""
        self.history.append({"role": "user", "content": question})
        for _ in range(self.settings.max_steps):
            response = self._call_claude()
            # Keep every block Claude sends, unchanged, so the next request continues the same conversation.
            self.history.append({"role": "assistant", "content": response.content})

            if response.stop_reason == "tool_use":
                self.history.append({"role": "user", "content": self._run_tools(response)})
                continue
            if response.stop_reason == "pause_turn":
                # A long web search paused; sending the conversation back lets it continue.
                continue
            if response.stop_reason == "refusal":
                return "Sorry, I can't help with that one. Try asking a different way."
            return answer_text(response)
        return "That took too many steps. Try asking a simpler question."

    def _call_claude(self) -> BetaMessage:
        return self.client.beta.messages.create(
            model=self.settings.model,
            max_tokens=MAX_TOKENS,
            system=system_prompt(date.today()),
            tools=[*web_tools(self.store.load_profile()), *self.tools],
            messages=self.history,
            output_config={"effort": self.settings.effort},
            betas=[FALLBACK_BETA],
            fallbacks="default",
        )

    def _run_tools(self, response: BetaMessage) -> list[BetaToolResultBlockParam]:
        results: list[BetaToolResultBlockParam] = []
        for block in response.content:
            if block.type != "tool_use":
                continue
            tool = self.tools_by_name.get(block.name)
            if tool is None:
                results.append(error_result(block.id, f"Unknown tool: {block.name}"))
                continue
            try:
                output = tool.call(block.input)
            except ValueError as error:
                results.append(error_result(block.id, str(error)))
                continue
            results.append({"type": "tool_result", "tool_use_id": block.id, "content": output})
        return results


def answer_text(response: BetaMessage) -> str:
    return "".join(block.text for block in response.content if block.type == "text").strip()


def error_result(tool_use_id: str, message: str) -> BetaToolResultBlockParam:
    return {"type": "tool_result", "tool_use_id": tool_use_id, "content": message, "is_error": True}
