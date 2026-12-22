"""Settings read from environment variables, with defaults that work out of the box."""

import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

APP_DIR = Path(__file__).resolve().parent.parent
ENV_FILE = APP_DIR / ".env"


@dataclass(frozen=True)
class Settings:
    model: str
    effort: str
    data_dir: Path
    max_steps: int

    @classmethod
    def from_env(cls) -> "Settings":
        # Reads ANTHROPIC_API_KEY and any settings from the app's .env file.
        # Variables already set in the shell win over the file.
        load_dotenv(ENV_FILE)
        return cls(
            model=os.environ.get("OPPORTUNITY_FINDER_MODEL", "claude-opus-5-5"),
            effort=os.environ.get("OPPORTUNITY_FINDER_EFFORT", "medium"),
            data_dir=Path(os.environ.get("OPPORTUNITY_FINDER_DATA_DIR", APP_DIR / "data")),
            max_steps=int(os.environ.get("OPPORTUNITY_FINDER_MAX_STEPS", "12")),
        )
