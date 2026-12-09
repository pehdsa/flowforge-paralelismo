# Parecer contínuo — FlowForge 1.3.14

Projeto: `pehdsa/flowforge-paralelismo`
Caminho: `/Volumes/trabalho/projetos/flowforge-parallel-test/flowforge-paralelismo`
Versão avaliada: FlowForge v1.3.14
Fuso horário de referência: America/Campo_Grande (UTC−04:00)

Este documento é um parecer contínuo. Cada nova observação entra como uma nova seção datada, e as anteriores não são reescritas.

---

## Observação de 2026-12-09 10:28 (America/Campo_Grande)

Etapa geral: verificação inicial, somente leitura, antes do primeiro ticket. O ACE recebeu ordem de não alterar arquivos e de não criar tickets, workers nem waves.

### Item 1 — Contexto do projeto correto

| Campo | Registro |
|---|---|
| Data/hora | 2026-12-09 10:28 (America/Campo_Grande) |
| Tela ou etapa | Cockpit: barra lateral expandida e resposta do ACE à verificação de leitura |
| Comportamento esperado | O ACE e o cockpit identificam corretamente o projeto, o caminho, o remoto e a branch |
| Comportamento observado | Projeto `pehdsa/flowforge-paralelismo`; caminho `/Volumes/trabalho/projetos/flowforge-parallel-test/flowforge-paralelismo`; remoto `origin` → `https://github.com/pehdsa/flowforge-paralelismo.git`; branch `main` |
| Evidência visual textual | A barra lateral expandida mostra o projeto. A resposta do ACE traz: "Caminho absoluto: /Volumes/trabalho/projetos/flowforge-parallel-test/flowforge-paralelismo", "Remoto GitHub: origin → https://github.com/pehdsa/flowforge-paralelismo.git", "Branch atual: main" |
| Impacto | Nenhum impacto negativo. Confirma o contexto em que os próximos testes vão rodar |
| Classificação | Observação (baseline positiva, não é bug) |
| Hipótese | Não se aplica: o comportamento está correto |

### Item 2 — Capacidade automática de workers

| Campo | Registro |
|---|---|
| Data/hora | 2026-12-09 10:28 (America/Campo_Grande) |
| Tela ou etapa | Resposta do ACE (leitura do estado do dashboard e da lista de workers) |
| Comportamento esperado | A capacidade de workers é informada com clareza e é suficiente para o teste de paralelismo pretendido |
| Comportamento observado | Capacidade automática de 2 workers, com 0 ativos e 2 livres |
| Evidência visual textual | Resposta do ACE: "Workers: 0 ativos. O limite automático é de 2 workers, e os 2 estão livres." |
| Impacto | O teste simultâneo fica limitado a dois workers |
| Classificação | Observação |
| Hipótese | Mais provável que seja configuração local ou da plataforma (limite calculado automaticamente pelo host). Ainda não há bug confirmado |

### Item 3 — Divergência sobre a sessão ativa

| Campo | Registro |
|---|---|
| Data/hora | 2026-12-09 10:28 (America/Campo_Grande) |
| Tela ou etapa | Cockpit (indicadores de sessão e de ACE) comparado com a resposta do ACE |
| Comportamento esperado | O cockpit e o ACE dão a mesma resposta sobre haver ou não uma sessão ativa, usando os mesmos termos |
| Comportamento observado | O cockpit mostra "SESSÃO FLOWFORGE 7m" e "ACE ativo", mas o ACE informou que nenhuma sessão do FlowForge está ativa |
| Evidência visual textual | Cockpit: "SESSÃO FLOWFORGE 7m" e "ACE ativo". Resposta do ACE: "Sessões: nenhuma sessão do FlowForge está ativa." |
| Impacto | Não fica claro qual é o estado operacional. Não dá para saber com segurança se existe uma sessão (com timer e ticket) em andamento |
| Classificação | **Bloqueador** para o planejamento e para a primeira wave, até ser esclarecido |
| Hipótese | Possível bug do FlowForge, de estado ou de terminologia. O cockpit pode estar contando a sessão do ACE (o tempo de vida do controlador), enquanto o ACE consulta a sessão de trabalho ligada a um ticket, que de fato não existe. Isso ainda precisa ser confirmado |

### Item 4 — Espera da caixa de entrada em segundo plano

| Campo | Registro |
|---|---|
| Data/hora | 2026-12-09 10:28 (America/Campo_Grande) |
| Tela ou etapa | Resposta do ACE e interface do cockpit |
| Comportamento esperado | Um processo que o ACE deixa rodando em segundo plano pode ser visto, identificado e, se necessário, parado ou limpo pela interface |
| Comportamento observado | O ACE disse que deixou a espera da caixa de entrada rodando em segundo plano. A interface não tem um controle visual claro para identificar, parar ou limpar esse processo |
| Evidência visual textual | Resposta do ACE: "Deixei a espera da caixa de entrada do FlowForge rodando em segundo plano, como as regras deste projeto pedem." Não aparece na interface um indicador ou um botão para esse processo |
| Impacto | O usuário não sabe o que está rodando por trás nem como interromper. Isso reduz a transparência durante o teste |
| Classificação | Observação (importante) |
| Hipótese | Talvez seja o funcionamento interno esperado do FlowForge (o ACE é instruído a manter essa espera sempre ativa), com uma falha de transparência na interface. Não está confirmado como bug |

### Item 5 — Arquivos criados na inicialização fora do controle de versão

| Campo | Registro |
|---|---|
| Data/hora | 2026-12-09 10:28 (America/Campo_Grande) |
| Tela ou etapa | Inicialização do projeto. O resultado aparece no `git status` lido pelo ACE |
| Comportamento esperado | Antes do primeiro ticket, o repositório está limpo, ou então os arquivos gerados pela plataforma são explicados e há orientação sobre o que fazer com eles |
| Comportamento observado | A inicialização criou `.claude/`, `.flowforge/` e `CLAUDE.md`, todos fora do controle de versão (*untracked*) |
| Evidência visual textual | Saída do `git status --short`: `?? .claude/`, `?? .flowforge/` e `?? CLAUDE.md`. Resposta do ACE: "Branch atual: main. Ainda não há commits, e .claude/, .flowforge/ e CLAUDE.md estão fora do controle de versão." |
| Impacto | O repositório já não está limpo antes do primeiro ticket, e não está claro se esses arquivos devem ou não ser versionados |
| Classificação | Observação |
| Hipótese | Pode ser a estrutura inicial esperada da plataforma (*scaffolding*) ou um problema de UX ou de documentação, porque falta orientação sobre o que fazer com esses arquivos |

### Item 6 — Estado inicial antes do teste: nenhum ticket, worker ou wave

| Campo | Registro |
|---|---|
| Data/hora | 2026-12-09 10:28 (America/Campo_Grande) |
| Tela ou etapa | Resposta do ACE (leitura de workers e da fila de waves) |
| Comportamento esperado | Antes do teste não existem tickets, workers nem waves |
| Comportamento observado | Nenhum ticket, worker ou wave foi criado. Há 0 workers ativos, e a fila de waves está vazia e parada (largura 1) |
| Evidência visual textual | Resposta do ACE: "Workers: 0 ativos." e "Waves: a fila está vazia, parada e com largura 1. Não há nenhuma em execução." |
| Impacto | Nenhum. É o ponto de partida do teste |
| Classificação | Observação (baseline) |
| Hipótese | Não se aplica: o comportamento está correto |

### Hipóteses a verificar

1. **Limite de workers configurável:** o limite de 2 workers pode ser configurável na própria plataforma. O modo atual é automático, e o valor depende dos recursos do host. É preciso confirmar se ele pode ser alterado pela interface e se existe um teto da empresa que o restringe, antes de tratar o limite como bug.
2. **O que significa "sessão":** verificar se o indicador "SESSÃO FLOWFORGE" do cockpit e a "sessão do FlowForge" consultada pelo ACE são o mesmo conceito. Talvez um seja a sessão do controlador e o outro a sessão de trabalho ligada a um ticket.
3. **Processo da caixa de entrada:** verificar se a espera da caixa de entrada aparece em algum lugar da interface e se existe uma forma prevista de pará-la.
4. **Arquivos da inicialização:** verificar na documentação do FlowForge se `.claude/`, `.flowforge/` e `CLAUDE.md` devem ser versionados, ignorados ou versionados só em parte.

---

## Observação de 2026-12-09 10:34 (America/Campo_Grande)

Etapa geral: leitura da tela Ajustes → Regras, para verificar a hipótese 1 da observação anterior (limite de workers configurável).

### Item 7 — Configuração de paralelismo visível em Ajustes → Regras

| Campo | Registro |
|---|---|
| Data/hora | 2026-12-09 10:34 (America/Campo_Grande) |
| Tela ou etapa | Ajustes → Regras |
| Comportamento esperado | Existe uma configuração visível para a capacidade de paralelismo |
| Comportamento observado | A tela mostra "Executores ao mesmo tempo: auto" e "comporta 2". O texto informa que a configuração vale para todos os projetos e que "auto" corresponde ao que o computador comporta |
| Evidência visual textual | Linha exibida diretamente na aba Regras: "Executores ao mesmo tempo: auto", "comporta 2" |
| Impacto | Confirma que o limite de dois workers é uma configuração global e automática da plataforma, e não um limite fixo do projeto |
| Classificação | Observação (não bloqueador) |
| Hipótese | Configuração local ou da plataforma. Não há bug confirmado |

### Item 8 — Memória do computador não detectada no modo automático

| Campo | Registro |
|---|---|
| Data/hora | 2026-12-09 10:34 (America/Campo_Grande) |
| Tela ou etapa | Ajustes → Regras |
| Comportamento esperado | O modo "auto" considera corretamente os recursos do computador, incluindo a memória |
| Comportamento observado | A tela mostra "Limite de memória por executor: 8G" e o aviso "a memória deste computador não é lida — vale o limite fixo acima". A memória não é detectada, e o cálculo usa o limite fixo de 8G |
| Evidência visual textual | Linha na aba Regras: "Limite de memória por executor: 8G", seguida do aviso "a memória deste computador não é lida — vale o limite fixo acima" |
| Impacto | Pode explicar por que a capacidade automática é de apenas dois executores e pode distorcer o paralelismo disponível |
| Classificação | Observação (importante, ainda não bloqueador) |
| Hipótese | Limitação na detecção ou na configuração local, ou possível bug do FlowForge |

### Ações na tela

Nenhum valor foi alterado. A saída dos ajustes foi feita com Esc, sem aplicar mudanças.

### Atualização das hipóteses a verificar

- **Hipótese 1 (limite de workers configurável):** confirmada em parte. O limite aparece em Ajustes → Regras como "Executores ao mesmo tempo: auto", vale para todos os projetos e está hoje em 2. Falta verificar se ele pode ser alterado e se há um teto da empresa.
- **Nova hipótese 5 — detecção de memória:** verificar por que a memória do computador não é lida e se, com a detecção funcionando ou com outro limite por executor, o modo "auto" passaria a comportar mais de dois executores.
