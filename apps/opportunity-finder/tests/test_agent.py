"""Tests that run without calling the OpenAI API: a fake client plays the model's side."""

import json
from pathlib import Path

from openai import OpenAI
from openai.types.responses import Response

from opportunity_finder.agent import Agent
from opportunity_finder.settings import Settings
from opportunity_finder.store import Event, Store, sorted_by_deadline
from opportunity_finder.tools import search_location, web_search_tool


def response(output: list[dict[str, object]]) -> Response:
    return Response.model_validate(
        {
            "id": "resp_test",
            "object": "response",
            "created_at": 0,
            "model": "gpt-6.2-sol",
            "output": output,
            "parallel_tool_calls": True,
            "tool_choice": "auto",
            "tools": [],
        }
    )


def function_call(name: str, arguments: dict[str, str]) -> dict[str, object]:
    return {
        "type": "function_call",
        "id": "fc_1",
        "call_id": "call_1",
        "name": name,
        "arguments": json.dumps(arguments),
        "status": "completed",
    }


def message(text: str) -> dict[str, object]:
    return {
        "type": "message",
        "id": "msg_1",
        "role": "assistant",
        "status": "completed",
        "content": [{"type": "output_text", "text": text, "annotations": []}],
    }


class FakeResponses:
    def __init__(self, replies: list[Response]) -> None:
        self.replies = replies
        self.requests: list[dict[str, object]] = []

    def create(self, **request: object) -> Response:
        input_items = request["input"]
        assert isinstance(input_items, list)
        # Copy the input: the agent keeps adding to its history list after the request is sent.
        self.requests.append({**request, "input": list(input_items)})
        return self.replies.pop(0)


class FakeClient(OpenAI):
    def __init__(self, replies: list[Response]) -> None:
        super().__init__(api_key="test")
        self.fake_responses = FakeResponses(replies)

    @property
    def responses(self) -> FakeResponses:  # type: ignore[override]
        return self.fake_responses


def make_agent(tmp_path: Path, replies: list[Response]) -> tuple[Agent, FakeClient]:
    client = FakeClient(replies)
    agent = Agent(Settings(model="gpt-6.2-sol", data_dir=tmp_path, max_steps=5), client=client)
    return agent, client


SAVE_INPUT = {
    "name": "Spring Hackathon",
    "category": "coding",
    "date": "2027-03-20",
    "registration_deadline": "2027-03-01",
    "cost": "Free",
    "eligibility": "Grades 6-12",
    "location": "Online",
    "url": "https://example.org/hackathon",
}


def test_runs_a_tool_then_answers(tmp_path: Path) -> None:
    agent, client = make_agent(
        tmp_path,
        [response([function_call("save_event", SAVE_INPUT)]), response([message("Saved the Spring Hackathon.")])],
    )

    assert agent.ask("Save the hackathon") == "Saved the Spring Hackathon."

    saved = json.loads((tmp_path / "events.json").read_text())
    assert [event["name"] for event in saved] == ["Spring Hackathon"]
    # Second request carries the question, the function call and its output.
    second_input = client.fake_responses.requests[1]["input"]
    assert isinstance(second_input, list) and len(second_input) == 3
    assert second_input[2]["type"] == "function_call_output"


def test_bad_tool_arguments_are_reported_to_the_model(tmp_path: Path) -> None:
    agent, _ = make_agent(
        tmp_path,
        [response([function_call("remove_event", {})]), response([message("Which event?")])],
    )

    agent.ask("Remove it")

    assert agent.history[2]["output"].startswith("Error:")


def test_empty_answer_gets_a_friendly_reply(tmp_path: Path) -> None:
    agent, _ = make_agent(tmp_path, [response([])])
    assert "can't help" in agent.ask("Something odd")


def test_events_sort_by_deadline_with_unknown_last() -> None:
    def event(name: str, deadline: str) -> Event:
        return {**SAVE_INPUT, "id": name, "name": name, "registration_deadline": deadline}

    names = [e["name"] for e in sorted_by_deadline([event("b", ""), event("c", "2027-05-01"), event("a", "2027-02-01")])]
    assert names == ["a", "c", "b"]


def test_remove_event(tmp_path: Path) -> None:
    store = Store(tmp_path)
    store.add_event({**SAVE_INPUT, "id": "abc12345"})
    assert store.remove_event("abc12345") is True
    assert store.remove_event("abc12345") is False


def test_search_is_localised_only_when_profile_has_a_place() -> None:
    assert search_location({}) is None
    assert search_location({"city": "Atlanta", "country": "US"}) == {
        "type": "approximate",
        "city": "Atlanta",
        "country": "US",
    }
    assert "user_location" not in web_search_tool({})
