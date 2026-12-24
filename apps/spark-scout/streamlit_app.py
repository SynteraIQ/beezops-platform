"""Spark Scout chat page: streamlit run streamlit_app.py"""

import hmac
from collections.abc import Mapping

import anthropic
import streamlit as st
from streamlit.errors import StreamlitSecretNotFoundError

from spark_scout.agent import Agent
from spark_scout.settings import Settings
from spark_scout.store import Profile, sorted_by_deadline

STARTERS = [
    "Math competitions I can still sign up for",
    "Hackathons near me for middle schoolers",
    "Speech and debate clubs or tournaments",
    "How do I plan ahead for a top college?",
]

STYLE = """
<style>
.block-container { padding-top: 2.5rem; max-width: 760px; }
.hero h1 {
  margin: 0; font-size: 2.6rem; font-weight: 800; letter-spacing: -0.03em;
  background: linear-gradient(90deg, #EA580C, #DB2777 55%, #7C3AED);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.hero p { margin: 0.25rem 0 1.5rem; color: #57534E; font-size: 1.05rem; }
.event-card {
  padding: 0.7rem 0.8rem; margin-bottom: 0.6rem; border: 1px solid #FED7AA;
  border-radius: 10px; background: #FFFFFF; font-size: 0.9rem; line-height: 1.4;
}
.event-card a { color: #C2410C; font-weight: 600; text-decoration: none; }
.event-card span { color: #78716C; font-size: 0.82rem; }
div[data-testid="stChatMessage"] { border-radius: 12px; }
</style>
"""


def secret(name: str) -> str | Mapping[str, object] | None:
    """A value from Streamlit secrets (on Streamlit Cloud), or None when there are no secrets."""
    try:
        value = st.secrets.get(name)
    except (StreamlitSecretNotFoundError, FileNotFoundError):
        return None
    return value if isinstance(value, (str, Mapping)) else None


def require_password() -> None:
    """Show a password screen when the app has a password secret. Locally there is none, so this is skipped."""
    password = secret("SPARK_SCOUT_PASSWORD")
    if not isinstance(password, str) or st.session_state.get("signed_in"):
        return
    if not password:
        st.error("SPARK_SCOUT_PASSWORD is empty. Set it in the app's secrets.")
        st.stop()
    with st.form("sign_in"):
        attempt = st.text_input("Password", type="password")
        if st.form_submit_button("Open Spark Scout"):
            if hmac.compare_digest(attempt, password):
                st.session_state.signed_in = True
                st.rerun()
            st.error("That password isn't right.")
    st.stop()


def make_agent() -> Agent:
    profile_secret = secret("profile")
    profile: Profile = dict(profile_secret) if isinstance(profile_secret, Mapping) else {}  # type: ignore[assignment]
    settings = Settings.from_env(default_profile=profile)
    api_key = secret("ANTHROPIC_API_KEY")
    client = anthropic.Anthropic(api_key=api_key) if isinstance(api_key, str) else None
    return Agent(settings, client=client)


def answer(question: str) -> None:
    agent: Agent = st.session_state.agent
    st.session_state.chat.append(("user", question))
    with st.chat_message("user"):
        st.markdown(question)
    with st.chat_message("assistant"):
        status = st.status("Thinking", expanded=False)
        placeholder = st.empty()
        text = ""
        for update in agent.stream(question):
            if update.kind == "status":
                status.update(label=f"{update.text}...")
            else:
                text += update.text
                placeholder.markdown(text + " ▌")
        placeholder.markdown(text)
        status.update(label="Done", state="complete")
    st.session_state.chat.append(("assistant", text))


def sidebar(agent: Agent) -> None:
    with st.sidebar:
        st.markdown("### Your profile")
        profile = agent.store.load_profile()
        if profile:
            place = ", ".join(part for part in (profile.get("city", ""), profile.get("region", "")) if part)
            st.markdown(f"Grade {profile.get('grade', '?')} · {place or 'No city set'}")
            interests = profile.get("interests", [])
            if interests:
                st.caption("Interests: " + ", ".join(interests))
        else:
            st.caption("No profile yet. Copy data/profile.example.json to data/profile.json.")

        st.markdown("### Saved events")
        events = sorted_by_deadline(agent.store.load_events())
        if not events:
            st.caption('Ask Spark Scout to "save" an event and it shows up here.')
        for event in events:
            deadline = event["registration_deadline"] or "deadline not confirmed"
            st.markdown(
                f'<div class="event-card"><a href="{event["url"]}" target="_blank">{event["name"]}</a><br>'
                f"<span>Sign up by {deadline} · {event['cost'] or 'cost unknown'}</span></div>",
                unsafe_allow_html=True,
            )
        st.divider()
        if st.button("New chat", use_container_width=True):
            st.session_state.agent = make_agent()
            st.session_state.chat = []
            st.rerun()


st.set_page_config(page_title="Spark Scout", page_icon="✨", layout="centered")
st.markdown(STYLE, unsafe_allow_html=True)
require_password()

if "agent" not in st.session_state:
    st.session_state.agent = make_agent()
    st.session_state.chat = []

st.markdown(
    '<div class="hero"><h1>Spark Scout</h1>'
    "<p>Find contests, clubs and hackathons near you, and plan your next step.</p></div>",
    unsafe_allow_html=True,
)

for role, text in st.session_state.chat:
    with st.chat_message(role):
        st.markdown(text)

question = st.chat_input("Ask about math contests, hackathons, speech club...")
if not st.session_state.chat and not question:
    columns = st.columns(2)
    for index, starter in enumerate(STARTERS):
        if columns[index % 2].button(starter, use_container_width=True):
            question = starter

if question:
    answer(question)

sidebar(st.session_state.agent)
st.caption("Spark Scout can make mistakes. Check dates on the official page, and ask a parent before signing up.")
