"""The agent loop: send the conversation to the model, run any tools it asks for, repeat until it answers."""

import json
from datetime import date

from openai import OpenAI
from openai.types.responses import Response, ResponseFunctionToolCall, ResponseInputItemParam, ResponseOutputItem
from openai.types.responses.response_input_param import FunctionCallOutput

from .prompts import system_prompt
from .settings import Settings
from .store import Store
from .tools import LocalTool, local_tools, web_search_tool

ConversationItem = ResponseInputItemParam | ResponseOutputItem


class Agent:
    def __init__(self, settings: Settings, client: OpenAI | None = None) -> None:
        self.settings = settings
        self.client = client or OpenAI()
        self.store = Store(settings.data_dir)
        self.tools = local_tools(self.store)
        self.tools_by_name: dict[str, LocalTool] = {tool.name: tool for tool in self.tools}
        self.history: list[ConversationItem] = []

    def ask(self, question: str) -> str:
        """Answer one question from the student. The full conversation is kept for follow-up questions."""
        self.history.append({"role": "user", "content": question})
        for _ in range(self.settings.max_steps):
            response = self._call_model()
            # Keep every output item, unchanged, so the next request continues the same conversation.
            self.history += response.output

            calls = [item for item in response.output if item.type == "function_call"]
            if not calls:
                return response.output_text.strip() or "Sorry, I can't help with that one. Try asking a different way."
            self.history += [self._run_tool(call) for call in calls]
        return "That took too many steps. Try asking a simpler question."

    def _call_model(self) -> Response:
        return self.client.responses.create(
            model=self.settings.model,
            instructions=system_prompt(date.today()),
            tools=[web_search_tool(self.store.load_profile()), *(tool.definition() for tool in self.tools)],
            input=self.history,
        )

    def _run_tool(self, call: ResponseFunctionToolCall) -> FunctionCallOutput:
        tool = self.tools_by_name.get(call.name)
        if tool is None:
            return tool_output(call.call_id, f"Error: unknown tool {call.name}")
        try:
            arguments = json.loads(call.arguments)
            return tool_output(call.call_id, tool.run(arguments))
        except (json.JSONDecodeError, KeyError, TypeError) as error:
            return tool_output(call.call_id, f"Error: invalid arguments ({error})")


def tool_output(call_id: str, output: str) -> FunctionCallOutput:
    return {"type": "function_call_output", "call_id": call_id, "output": output}
