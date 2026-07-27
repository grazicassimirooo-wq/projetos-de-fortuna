---
name: openhands-agent
description: Use esta skill sempre que for preciso criar, rodar, estender ou depurar o agente autônomo deste repositório (projetos-de-fortuna), que é construído sobre o OpenHands Software Agent SDK. Gatilhos - "criar agente", "rodar o agente", "adicionar ferramenta ao agente", "adicionar skill", "openhands", "agent sdk".
---

# Agente OpenHands do projetos-de-fortuna

Este repositório incorpora o [OpenHands Software Agent SDK](https://github.com/OpenHands/software-agent-sdk)
(pacotes `openhands-sdk` e `openhands-tools`, PyPI, Python >=3.12) para
construir agentes autônomos que automatizam tarefas dos projetos de fortuna
do usuário.

## Estrutura

- `pyproject.toml` — dependências (`openhands-sdk`, `openhands-tools`, `python-dotenv`).
- `.env.example` — variáveis `LLM_MODEL`, `LLM_API_KEY`, `LLM_BASE_URL`. Copiar para `.env` (nunca commitar `.env`).
- `src/projetos_de_fortuna/agent.py` — monta o `Agent` (LLM + tools + `AgentContext`) e expõe `build_agent()`/`run(task)`.
- `skills/` — arquivos Markdown carregados como `Skill` (contexto do agente, ex.: `skills/repo.md` é sempre ativa). Skills com `KeywordTrigger` só ativam quando uma palavra-chave aparece na mensagem do usuário.

## Padrão de uso do SDK

```python
from openhands.sdk import LLM, Agent, AgentContext, Conversation, Tool
from openhands.sdk.context import Skill, KeywordTrigger
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.terminal import TerminalTool

llm = LLM(model=..., api_key=...)
agent = Agent(llm=llm, tools=[Tool(name=TerminalTool.name), Tool(name=FileEditorTool.name)],
              agent_context=AgentContext(skills=[...]))
conversation = Conversation(agent=agent, workspace=cwd)
conversation.send_message("tarefa")
conversation.run()
```

## Ao trabalhar neste repositório

- Para **rodar** o agente: `python -m projetos_de_fortuna.agent "tarefa"` (requer `.env` preenchido e `pip install -e .`).
- Para **adicionar uma ferramenta nova**: criar/instanciar em `agent.py`, seguindo o padrão `Tool(name=MinhaTool.name)` e importar de `openhands.tools.*` ou implementar uma tool customizada (ver exemplos oficiais em `examples/01_standalone_sdk/02_custom_tools.py` no repo do SDK).
- Para **adicionar contexto/instruções permanentes**: criar um novo arquivo em `skills/`, com `trigger=None` para sempre ativo ou `KeywordTrigger(keywords=[...])` para ativação condicional, e registrar em `_load_repo_skill`/`AgentContext(skills=[...])` dentro de `agent.py`.
- Multi-agente e delegação (`AgentDelegate`), execução em sandbox remoto (`openhands-agent-server`, Docker/Kubernetes) e integração MCP são recursos do SDK disponíveis para quando o projeto crescer — não pré-implementar sem necessidade concreta.
- Documentação oficial: https://docs.openhands.dev/sdk
