"""The agent's tools: two built-in web tools, and five local tools that use the JSON files."""

import json

from anthropic import beta_tool
from anthropic.lib.tools import BetaFunctionTool
from anthropic.types.beta import (
    BetaUserLocationParam,
    BetaWebFetchTool20260318Param,
    BetaWebSearchTool20260318Param,
)

from .store import Activity, Event, Profile, Store, new_id, sorted_by_deadline

MAX_SEARCHES_PER_TURN = 10
MAX_FETCHES_PER_TURN = 10


def web_tools(profile: Profile) -> list[BetaWebSearchTool20260318Param | BetaWebFetchTool20260318Param]:
    """Built-in tools that run on Anthropic's servers. Search results are localised to the profile's city."""
    search: BetaWebSearchTool20260318Param = {
        "type": "web_search_20260318",
        "name": "web_search",
        "max_uses": MAX_SEARCHES_PER_TURN,
    }
    location = search_location(profile)
    if location is not None:
        search["user_location"] = location
    fetch: BetaWebFetchTool20260318Param = {
        "type": "web_fetch_20260318",
        "name": "web_fetch",
        "max_uses": MAX_FETCHES_PER_TURN,
    }
    return [search, fetch]


def search_location(profile: Profile) -> BetaUserLocationParam | None:
    location: BetaUserLocationParam = {"type": "approximate"}
    if profile.get("city"):
        location["city"] = profile["city"]
    if profile.get("region"):
        location["region"] = profile["region"]
    if profile.get("country"):
        location["country"] = profile["country"]
    if profile.get("timezone"):
        location["timezone"] = profile["timezone"]
    return location if len(location) > 1 else None


def local_tools(store: Store) -> list[BetaFunctionTool]:
    """Tools that run on this computer. Each returns JSON text for Claude to read."""

    @beta_tool(eager_input_streaming=True)
    def get_profile() -> str:
        """Get the student's profile: grade, city and interests. Use it to tailor searches and advice."""
        return json.dumps(store.load_profile())

    @beta_tool(eager_input_streaming=True)
    def save_event(
        name: str,
        category: str,
        date: str,
        registration_deadline: str,
        cost: str,
        eligibility: str,
        location: str,
        url: str,
    ) -> str:
        """Save an event to the student's list. Only call this when the student asks to save it.

        Args:
            name: Event name, e.g. "MATHCOUNTS Chapter Competition".
            category: One of math, coding, science, speech, writing, summer, other.
            date: Event date as YYYY-MM-DD, or "" if not confirmed.
            registration_deadline: Registration deadline as YYYY-MM-DD, or "" if not confirmed.
            cost: Cost as shown on the official page, e.g. "Free" or "$40", or "" if unknown.
            eligibility: Who can enter, e.g. "Grades 6-8".
            location: City and venue, or "Online".
            url: Link to the organiser's official page.
        """
        event: Event = {
            "id": new_id(),
            "name": name,
            "category": category,
            "date": date,
            "registration_deadline": registration_deadline,
            "cost": cost,
            "eligibility": eligibility,
            "location": location,
            "url": url,
        }
        return json.dumps(store.add_event(event))

    @beta_tool(eager_input_streaming=True)
    def list_events() -> str:
        """List the student's saved events, soonest registration deadline first."""
        return json.dumps(sorted_by_deadline(store.load_events()))

    @beta_tool(eager_input_streaming=True)
    def remove_event(event_id: str) -> str:
        """Remove a saved event from the list.

        Args:
            event_id: The event's id, from list_events.
        """
        removed = store.remove_event(event_id)
        return json.dumps({"removed": removed, "event_id": event_id})

    @beta_tool(eager_input_streaming=True)
    def log_activity(date: str, title: str, category: str, details: str) -> str:
        """Record something the student did, for planning ahead: a contest result, a club role, a project.

        Args:
            date: When it happened, as YYYY-MM-DD.
            title: Short title, e.g. "AMC 8".
            category: One of math, coding, science, speech, writing, service, sport, arts, other.
            details: What happened, e.g. a score, role, award or hours.
        """
        activity: Activity = {"id": new_id(), "date": date, "title": title, "category": category, "details": details}
        return json.dumps(store.add_activity(activity))

    return [get_profile, save_event, list_events, remove_event, log_activity]
