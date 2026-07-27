# projetos-de-fortuna

Agentes autônomos para os projetos de fortuna, construídos sobre o
[OpenHands Software Agent SDK](https://github.com/OpenHands/software-agent-sdk).

## Como funciona

Este repositório usa o pacote `openhands-sdk` para instanciar um agente com
acesso a terminal, editor de arquivos e task tracker, capaz de executar
tarefas autônomas dentro do workspace do projeto (organização de dados,
relatórios, manutenção de código, etc).

- `src/projetos_de_fortuna/agent.py` — monta e executa o agente.
- `skills/` — instruções de contexto (skills) carregadas pelo agente.
- `.claude/skills/openhands-agent/` — skill do Claude Code com o guia de como
  estender este agente.

## Configuração

```bash
python -m venv .venv && source .venv/bin/activate
pip install -e .
cp .env.example .env  # preencha LLM_API_KEY
```

## Uso

```bash
python -m projetos_de_fortuna.agent "descreva a tarefa aqui"
```
