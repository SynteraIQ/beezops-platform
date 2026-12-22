"""Tests that run without calling the Claude API: a fake client plays Claude's side."""

import json
from pathlib import Path

import anthropic
from anthropic.types.beta import BetaMessage

from opportunity_finder.agent import Agent
from opportunity_finder.settings import Settings
from opportunity_finder.store import Event, Store, sorted_by_deadline
from opportunity_finder.tools import search_location, web_tools


def message(stop_reason: str, content: list[dict[str, object]]) -> BetaMessage:
    return BetaMessage.model_validate(
        {
            "id": "msg_test",
            "type": "message",
            "role": "assistant",
            "model": "claude-opus-5-5",
            "content": content,
            "stop_reason": stop_reason,
            "stop_sequence": None,
            "usage": {"input_tokens": 1, "output_tokens": 1},
        }
    )


class FakeMessages:
    def __init__(self, replies: list[BetaMessage]) -> None:
        self.replies = replies
        self.requests: list[dict[str, object]] = []

    def create(self, **request: object) -> BetaMessage:
        self.requests.append(request)
        return self.replies.pop(0)


class FakeBeta:
    def __init__(self, messages: FakeMessages) -> None:
        self.messages = messages


class FakeClient(anthropic.Anthropic):
    def __init__(self, replies: list[BetaMessage]) -> None:
        super().__init__(api_key="test")
        self.fake_messages = FakeMessages(replies)

    @property
    def beta(self) -> FakeBeta:  # type: ignore[override]
        return FakeBeta(self.fake_messages)


def make_agent(tmp_path: Path, replies: list[BetaMessage]) -> tuple[Agent, FakeClient]:
    settings = Settings(model="claude-opus-5-5", effort="medium", data_dir=tmp_path, max_steps=5)
    client = FakeClient(replies)
    return Agent(settings, client=client), client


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
        [
            message("tool_use", [{"type": "tool_use", "id": "toolu_1", "name": "save_event", "input": SAVE_INPUT}]),
            message("end_turn", [{"type": "text", "text": "Saved the Spring Hackathon."}]),
        ],
    )

    assert agent.ask("Save the hackathon") == "Saved the Spring Hackathon."

    saved = json.loads((tmp_path / "events.json").read_text())
    assert [event["name"] for event in saved] == ["Spring Hackathon"]
    # user, assistant tool_use, user tool_result, assistant answer
    assert [turn["role"] for turn in agent.history] == ["user", "assistant", "user", "assistant"]
    assert client.fake_messages.requests[0]["fallbacks"] == "default"


def test_bad_tool_input_is_reported_to_claude(tmp_path: Path) -> None:
    agent, _ = make_agent(
        tmp_path,
        [
            message("tool_use", [{"type": "tool_use", "id": "toolu_1", "name": "remove_event", "input": {}}]),
            message("end_turn", [{"type": "text", "text": "Which event?"}]),
        ],
    )

    agent.ask("Remove it")

    tool_result = agent.history[2]["content"][0]
    assert tool_result["is_error"] is True


def test_refusal_gets_a_friendly_reply(tmp_path: Path) -> None:
    agent, _ = make_agent(tmp_path, [message("refusal", [])])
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
    assert "user_location" not in web_tools({})[0]
