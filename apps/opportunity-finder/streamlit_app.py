"""Chat page: streamlit run streamlit_app.py"""

import streamlit as st

from opportunity_finder.agent import Agent
from opportunity_finder.settings import Settings

st.set_page_config(page_title="Opportunity Finder")
st.title("Opportunity Finder")
st.caption("Competitions, clubs and events, plus help planning ahead. A parent registers for anything you sign up for.")

if "agent" not in st.session_state:
    st.session_state.agent = Agent(Settings.from_env())
    st.session_state.chat = []

for role, text in st.session_state.chat:
    with st.chat_message(role):
        st.markdown(text)

question = st.chat_input("Ask about math competitions, hackathons, speech club...")
if question:
    st.session_state.chat.append(("user", question))
    with st.chat_message("user"):
        st.markdown(question)
    with st.chat_message("assistant"):
        with st.spinner("Searching..."):
            answer = st.session_state.agent.ask(question)
        st.markdown(answer)
    st.session_state.chat.append(("assistant", answer))
