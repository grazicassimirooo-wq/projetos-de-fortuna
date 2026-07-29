"""Ponto de entrada do agente autônomo do projetos-de-fortuna.

Usa o OpenHands Software Agent SDK para instanciar um agente com acesso a
terminal, editor de arquivos e task tracker, carregando a skill do
repositório (skills/repo.md) como contexto sempre ativo.

Uso:
    python -m projetos_de_fortuna.agent "sua tarefa aqui"
"""

import os
import sys
from pathlib import Path

from dotenv import load_dotenv
from pydantic import SecretStr

from openhands.sdk import LLM, Agent, AgentContext, Conversation, Tool
from openhands.sdk.context import KeywordTrigger, Skill
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


REPO_ROOT = Path(__file__).resolve().parents[2]


def _load_repo_skill() -> Skill:
    repo_skill_path = REPO_ROOT / "skills" / "repo.md"
    return Skill(
        name="repo.md",
        content=repo_skill_path.read_text(encoding="utf-8"),
        source=str(repo_skill_path),
        trigger=None,  # sempre ativa
    )


def _load_threejs_skill() -> Skill:
    threejs_skill_path = REPO_ROOT / "skills" / "threejs.md"
    return Skill(
        name="threejs.md",
        content=threejs_skill_path.read_text(encoding="utf-8"),
        source=str(threejs_skill_path),
        trigger=KeywordTrigger(
            keywords=["three.js", "threejs", "webgl", "3d", "modelo 3d", "cena 3d"]
        ),
    )


def build_agent() -> Agent:
    load_dotenv(REPO_ROOT / ".env")

    api_key = os.getenv("LLM_API_KEY")
    if not api_key:
        raise RuntimeError(
            "LLM_API_KEY não configurada. Copie .env.example para .env "
            "e preencha suas credenciais."
        )

    llm = LLM(
        usage_id="projetos-de-fortuna-agent",
        model=os.getenv("LLM_MODEL", "gpt-5.5"),
        base_url=os.getenv("LLM_BASE_URL") or None,
        api_key=SecretStr(api_key),
    )

    agent_context = AgentContext(skills=[_load_repo_skill(), _load_threejs_skill()])

    return Agent(
        llm=llm,
        tools=[
            Tool(name=TerminalTool.name),
            Tool(name=FileEditorTool.name),
            Tool(name=TaskTrackerTool.name),
        ],
        agent_context=agent_context,
    )


def run(task: str) -> None:
    agent = build_agent()
    conversation = Conversation(agent=agent, workspace=str(REPO_ROOT))
    conversation.send_message(task)
    conversation.run()


def main() -> None:
    if len(sys.argv) < 2:
        print('Uso: python -m projetos_de_fortuna.agent "sua tarefa aqui"')
        sys.exit(1)
    run(" ".join(sys.argv[1:]))


if __name__ == "__main__":
    main()
