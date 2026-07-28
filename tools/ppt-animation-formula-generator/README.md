# Gerador de Fórmulas de Animação — ppt-master

> ⚠️ **Como usar:** este app só gera fórmula dentro de uma conversa ativa no
> claude.ai, onde o Claude renderiza o artifact e a capacidade de IA
> (`window.claude.complete`) fica disponível. Abrir o link publicado
> standalone (`claude.ai/code/artifact/...`) ou o arquivo
> `dist/formula-animacao.html` fora do chat resulta no erro "capacidade de
> IA não está disponível" — não é um bug, é uma limitação da API. Peça ao
> Claude para exibir este artifact na conversa antes de usar.

Página interativa (Claude Artifact) que traduz uma descrição em português —
um objetivo comunicacional, uma referência visual ou algo vago como "tá muito
parado" — em uma fórmula de animação estruturada para o skill
[`ppt-master`](https://github.com/hugohe3/ppt-master): mecanismo (transição
de página, animação de objeto isolada ou uma das receitas combinadas),
estrutura de páginas/`<g id>` necessária, um trecho de `animations.json`
pronto para colar, alternativa via CLI quando aplicável, e os avisos/hard
rules relevantes do contrato.

Artifact publicado: https://claude.ai/code/artifact/7689e78a-4859-43e7-8475-5e8fb2851ee6

## Como funciona

- A whitelist completa de chaves (48 transições nativas + 203 animações de
  objeto) é extraída literalmente de `python3 skills/ppt-master/scripts/pptx_animations.py --list`
  no repositório `ppt-master` e embutida no app — nenhum nome de efeito é
  inventado, e toda chave retornada pela IA é revalidada contra essa lista no
  cliente antes de ser exibida.
- O contrato de movimento (defaults, schema do sidecar `animations.json`,
  pareamento determinístico de Morph, as quatro receitas recorrentes de
  `references/animations.md` §4.2, e as regras de agrupamento de
  `references/shared-standards-core.md` §4.3) é condensado em
  `app.js` (`KB_DIGEST`) e enviado como contexto em todo pedido.
- A geração usa `window.claude.complete(prompt)` — a API de IA nativa dos
  Claude Artifacts. **Só existe dentro do iframe do claude.ai**; abrir o
  `dist/formula-animacao.html` localmente ou hospedado em outro lugar cai no
  estado de erro tratado no app ("capacidade de IA não está disponível").

## Estrutura

```
template.html   shell HTML/CSS com placeholders __APP_JS__ / __JBMONO_B64__ / __PUBSANS_B64__
app.js          toda a lógica do app: registro de chaves, prompt, estado, renderização
fonts/          JetBrains Mono e Public Sans (latin, variável), usadas via @font-face data URI
build.py        injeta app.js e as fontes em base64 dentro de template.html
dist/           saída do build — o HTML autocontido publicado como Artifact
```

## Rebuild

```bash
python3 tools/ppt-animation-formula-generator/build.py
```

Depois de rodar, publique `dist/formula-animacao.html` como Artifact para
atualizar a página em produção.
