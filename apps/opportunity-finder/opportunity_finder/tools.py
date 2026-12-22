"""The agent's tools: OpenAI's built-in web search, and five local tools that use the JSON files."""

import json
from collections.abc import Callable
from dataclasses import dataclass

from openai.types.responses import FunctionToolParam, WebSearchToolParam
from openai.types.responses.web_search_tool_param import UserLocation

from .store import Activity, Event, Profile, Store, new_id, sorted_by_deadline

ToolArguments = dict[str, object]


@dataclass(frozen=True)
class LocalTool:
    """A tool that runs on this computer: its definition for the model, and the Python function behind it."""

    name: str
    description: str
    properties: dict[str, dict[str, str]]
    run: Callable[[ToolArguments], str]

    def definition(self) -> FunctionToolParam:
        return {
            "type": "function",
            "name": self.name,
            "description": self.description,
            "parameters": {
                "type": "object",
                "properties": self.properties,
                "required": list(self.properties),
                "additionalProperties": False,
            },
            "strict": True,
        }


def web_search_tool(profile: Profile) -> WebSearchToolParam:
    """OpenAI's built-in web search. Results are localised to the profile's city when one is set."""
    tool: WebSearchToolParam = {"type": "web_search"}
    location = search_location(profile)
    if location is not None:
        tool["user_location"] = location
    return tool


def search_location(profile: Profile) -> UserLocation | None:
    location: UserLocation = {"type": "approximate"}
    if profile.get("city"):
        location["city"] = profile["city"]
    if profile.get("region"):
        location["region"] = profile["region"]
    if profile.get("country"):
        location["country"] = profile["country"]
    if profile.get("timezone"):
        location["timezone"] = profile["timezone"]
    return location if len(location) > 1 else None


def text(description: str) -> dict[str, str]:
    return {"type": "string", "description": description}


def local_tools(store: Store) -> list[LocalTool]:
    """Tools that run on this computer. Each returns JSON text for the model to read."""

    def get_profile(_: ToolArguments) -> str:
        return json.dumps(store.load_profile())

    def save_event(args: ToolArguments) -> str:
        event: Event = {
            "id": new_id(),
            "name": str(args["name"]),
            "category": str(args["category"]),
            "date": str(args["date"]),
            "registration_deadline": str(args["registration_deadline"]),
            "cost": str(args["cost"]),
            "eligibility": str(args["eligibility"]),
            "location": str(args["location"]),
            "url": str(args["url"]),
        }
        return json.dumps(store.add_event(event))

    def list_events(_: ToolArguments) -> str:
        return json.dumps(sorted_by_deadline(store.load_events()))

    def remove_event(args: ToolArguments) -> str:
        event_id = str(args["event_id"])
        return json.dumps({"removed": store.remove_event(event_id), "event_id": event_id})

    def log_activity(args: ToolArguments) -> str:
        activity: Activity = {
            "id": new_id(),
            "date": str(args["date"]),
            "title": str(args["title"]),
            "category": str(args["category"]),
            "details": str(args["details"]),
        }
        return json.dumps(store.add_activity(activity))

    return [
        LocalTool(
            name="get_profile",
            description="Get the student's profile: grade, city and interests. Use it to tailor searches and advice.",
            properties={},
            run=get_profile,
        ),
        LocalTool(
            name="save_event",
            description="Save an event to the student's list. Only call this when the student asks to save it.",
            properties={
                "name": text('Event name, e.g. "MATHCOUNTS Chapter Competition".'),
                "category": text("One of math, coding, science, speech, writing, summer, other."),
                "date": text('Event date as YYYY-MM-DD, or "" if not confirmed.'),
                "registration_deadline": text('Registration deadline as YYYY-MM-DD, or "" if not confirmed.'),
                "cost": text('Cost as shown on the official page, e.g. "Free" or "$40", or "" if unknown.'),
                "eligibility": text('Who can enter, e.g. "Grades 6-8".'),
                "location": text('City and venue, or "Online".'),
                "url": text("Link to the organiser's official page."),
            },
            run=save_event,
        ),
        LocalTool(
            name="list_events",
            description="List the student's saved events, soonest registration deadline first.",
            properties={},
            run=list_events,
        ),
        LocalTool(
            name="remove_event",
            description="Remove a saved event from the list.",
            properties={"event_id": text("The event's id, from list_events.")},
            run=remove_event,
        ),
        LocalTool(
            name="log_activity",
            description=(
                "Record something the student did, for planning ahead: a contest result, a club role, a project."
            ),
            properties={
                "date": text("When it happened, as YYYY-MM-DD."),
                "title": text('Short title, e.g. "AMC 8".'),
                "category": text("One of math, coding, science, speech, writing, service, sport, arts, other."),
                "details": text("What happened, e.g. a score, role, award or hours."),
            },
            run=log_activity,
        ),
    ]
