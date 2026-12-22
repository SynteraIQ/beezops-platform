"""Settings read from environment variables, with defaults that work out of the box."""

import os
from dataclasses import dataclass
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent.parent


@dataclass(frozen=True)
class Settings:
    model: str
    effort: str
    data_dir: Path
    max_steps: int

    @classmethod
    def from_env(cls) -> "Settings":
        return cls(
            model=os.environ.get("OPPORTUNITY_FINDER_MODEL", "claude-opus-5-5"),
            effort=os.environ.get("OPPORTUNITY_FINDER_EFFORT", "medium"),
            data_dir=Path(os.environ.get("OPPORTUNITY_FINDER_DATA_DIR", APP_DIR / "data")),
            max_steps=int(os.environ.get("OPPORTUNITY_FINDER_MAX_STEPS", "12")),
        )
