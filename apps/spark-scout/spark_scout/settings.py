"""Settings read from environment variables, with defaults that work out of the box."""

import os
from dataclasses import dataclass, field
from pathlib import Path

from dotenv import load_dotenv

from .store import Profile

APP_DIR = Path(__file__).resolve().parent.parent
ENV_FILE = APP_DIR / ".env"


@dataclass(frozen=True)
class Settings:
    model: str
    effort: str
    data_dir: Path
    max_steps: int
    # Used when data/profile.json doesn't exist, e.g. on Streamlit Cloud, where it comes from the app's secrets.
    default_profile: Profile = field(default_factory=lambda: Profile())

    @classmethod
    def from_env(cls, default_profile: Profile | None = None) -> "Settings":
        # Reads ANTHROPIC_API_KEY and any settings from the app's .env file.
        # Variables already set in the shell win over the file.
        load_dotenv(ENV_FILE)
        return cls(
            model=os.environ.get("SPARK_SCOUT_MODEL", "claude-opus-5-5"),
            effort=os.environ.get("SPARK_SCOUT_EFFORT", "low"),
            data_dir=Path(os.environ.get("SPARK_SCOUT_DATA_DIR", APP_DIR / "data")),
            max_steps=int(os.environ.get("SPARK_SCOUT_MAX_STEPS", "12")),
            default_profile=default_profile or Profile(),
        )
