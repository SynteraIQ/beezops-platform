"""Terminal chat: python -m spark_scout"""

from .agent import Agent
from .settings import Settings


def main() -> None:
    agent = Agent(Settings.from_env())
    print("Spark Scout. Ask about competitions, clubs and events. Type 'quit' to stop.\n")
    while True:
        question = input("You: ").strip()
        if question.lower() in {"quit", "exit"}:
            break
        if not question:
            continue
        print("\nSpark Scout: ", end="", flush=True)
        for update in agent.stream(question):
            if update.kind == "status":
                print(f"[{update.text}...] ", end="", flush=True)
            else:
                print(update.text, end="", flush=True)
        print("\n")


if __name__ == "__main__":
    main()
