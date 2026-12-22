"""Terminal chat: python -m opportunity_finder"""

from .agent import Agent
from .settings import Settings


def main() -> None:
    agent = Agent(Settings.from_env())
    print("Opportunity Finder. Ask about competitions, clubs and events. Type 'quit' to stop.\n")
    while True:
        question = input("You: ").strip()
        if question.lower() in {"quit", "exit"}:
            break
        if question:
            print(f"\nAgent: {agent.ask(question)}\n")


if __name__ == "__main__":
    main()
