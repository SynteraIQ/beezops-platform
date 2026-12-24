"""Reads and writes the agent's JSON files: profile, saved events and activity log."""

import json
import uuid
from pathlib import Path
from typing import TypedDict


class Profile(TypedDict, total=False):
    grade: int
    city: str
    region: str
    country: str
    timezone: str
    interests: list[str]


class Event(TypedDict):
    id: str
    name: str
    category: str
    date: str
    registration_deadline: str
    cost: str
    eligibility: str
    location: str
    url: str


class Activity(TypedDict):
    id: str
    date: str
    title: str
    category: str
    details: str


class Store:
    """Keeps everything in plain JSON files that are easy to open and fix by hand."""

    def __init__(self, data_dir: Path, default_profile: Profile | None = None) -> None:
        self.data_dir = data_dir
        self.default_profile: Profile = default_profile or {}
        self.profile_path = data_dir / "profile.json"
        self.events_path = data_dir / "events.json"
        self.activities_path = data_dir / "activities.json"

    def load_profile(self) -> Profile:
        if not self.profile_path.exists():
            return self.default_profile
        profile: Profile = json.loads(self.profile_path.read_text())
        return profile

    def load_events(self) -> list[Event]:
        if not self.events_path.exists():
            return []
        events: list[Event] = json.loads(self.events_path.read_text())
        return events

    def load_activities(self) -> list[Activity]:
        if not self.activities_path.exists():
            return []
        activities: list[Activity] = json.loads(self.activities_path.read_text())
        return activities

    def add_event(self, event: Event) -> Event:
        events = self.load_events()
        events.append(event)
        self._write(self.events_path, events)
        return event

    def remove_event(self, event_id: str) -> bool:
        events = self.load_events()
        kept = [event for event in events if event["id"] != event_id]
        if len(kept) == len(events):
            return False
        self._write(self.events_path, kept)
        return True

    def add_activity(self, activity: Activity) -> Activity:
        activities = self.load_activities()
        activities.append(activity)
        self._write(self.activities_path, activities)
        return activity

    def _write(self, path: Path, items: list[Event] | list[Activity]) -> None:
        self.data_dir.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(items, indent=2) + "\n")


def new_id() -> str:
    return uuid.uuid4().hex[:8]


def sorted_by_deadline(events: list[Event]) -> list[Event]:
    """Soonest deadline first; events with no known deadline go last."""
    return sorted(events, key=lambda event: (event["registration_deadline"] == "", event["registration_deadline"]))
