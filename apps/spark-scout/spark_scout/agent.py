"""The agent loop: stream the conversation to Claude, run any tools it asks for, repeat until it answers."""

from collections.abc import Iterator
from dataclasses import dataclass
from datetime import date
from typing import Literal

import anthropic
from anthropic.lib.tools import BetaFunctionTool
from anthropic.types.beta import BetaMessage, BetaMessageParam, BetaToolResultBlockParam

from .prompts import system_prompt
from .settings import Settings
from .store import Store
from .tools import local_tools, web_tools

MAX_TOKENS = 16000
MAX_JSON_RETRIES = 2
FALLBACK_BETA = "server-side-fallback-2026-07-01"

# What the chat page shows while a tool runs.
TOOL_STATUS = {
    "web_search": "Searching the web",
    "web_fetch": "Reading an event page",
    "get_profile": "Checking your profile",
    "save_event": "Saving to your list",
    "list_events": "Checking your saved events",
    "remove_event": "Updating your list",
    "log_activity": "Logging your activity",
}

REFUSAL_REPLY = "Sorry, I can't help with that one. Try asking a different way."
TOO_LONG_REPLY = "That took too many steps. Try asking a simpler question."


@dataclass(frozen=True)
class Update:
    """One piece of a streamed answer: a status line while working, or text of the answer."""

    kind: Literal["status", "text"]
    text: str


class Agent:
    def __init__(self, settings: Settings, client: anthropic.Anthropic | None = None) -> None:
        self.settings = settings
        self.client = client or anthropic.Anthropic()
        self.store = Store(settings.data_dir, settings.default_profile)
        self.tools = local_tools(self.store)
        self.tools_by_name: dict[str, BetaFunctionTool] = {tool.name: tool for tool in self.tools}
        self.history: list[BetaMessageParam] = []

    def ask(self, question: str) -> str:
        """Answer one question and return the whole answer at once."""
        return "".join(update.text for update in self.stream(question) if update.kind == "text").strip()

    def stream(self, question: str) -> Iterator[Update]:
        """Answer one question, yielding status lines and answer text as they arrive.

        The full conversation is kept, unchanged, so follow-up questions continue it.
        """
        self.history.append({"role": "user", "content": question})
        wrote_text = False
        json_retries = 0
        for _ in range(self.settings.max_steps):
            try:
                with self.client.beta.messages.stream(**self._request()) as stream:
                    started_text = False
                    for event in stream:
                        if event.type == "content_block_start":
                            name = getattr(event.content_block, "name", "")
                            if name in TOOL_STATUS:
                                yield Update("status", TOOL_STATUS[name])
                        elif event.type == "text":
                            if wrote_text and not started_text:
                                yield Update("text", "\n\n")
                            started_text = wrote_text = True
                            yield Update("text", event.text)
                    response = stream.get_final_message()
            except ValueError:
                # A tool's input arrived as JSON the SDK couldn't parse: ask again, a limited number of times.
                json_retries += 1
                if json_retries > MAX_JSON_RETRIES:
                    raise
                continue
            json_retries = 0

            has_tool_use = any(block.type == "tool_use" for block in response.content)
            if response.stop_reason == "refusal":
                self.history.append({"role": "assistant", "content": response.content})
                yield Update("text", REFUSAL_REPLY)
                return
            if response.stop_reason == "max_tokens" and has_tool_use:
                # The tool call was cut off, so it can't run; leave it out of the conversation.
                yield Update("text", TOO_LONG_REPLY)
                return

            # Keep every block Claude sends, unchanged, so the next request continues the same conversation.
            self.history.append({"role": "assistant", "content": response.content})
            if response.stop_reason == "tool_use":
                self.history.append({"role": "user", "content": self._run_tools(response)})
                continue
            if response.stop_reason == "pause_turn":
                # A long web search paused; sending the conversation back lets it continue.
                continue
            return
        yield Update("text", TOO_LONG_REPLY)

    def _request(self) -> dict[str, object]:
        return {
            "model": self.settings.model,
            "max_tokens": MAX_TOKENS,
            "system": system_prompt(date.today()),
            "tools": [*web_tools(self.store.load_profile()), *self.tools],
            "messages": self.history,
            "output_config": {"effort": self.settings.effort},
            # Caches the instructions, tools and conversation so each step of the loop starts faster.
            "cache_control": {"type": "ephemeral"},
            "betas": [FALLBACK_BETA],
            "fallbacks": "default",
        }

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
                # .call validates the input against the tool's schema and raises ValueError if it doesn't match.
                output = tool.call(block.input)
            except ValueError as error:
                results.append(error_result(block.id, str(error)))
                continue
            results.append({"type": "tool_result", "tool_use_id": block.id, "content": output})
        return results


def error_result(tool_use_id: str, message: str) -> BetaToolResultBlockParam:
    return {"type": "tool_result", "tool_use_id": tool_use_id, "content": message, "is_error": True}
