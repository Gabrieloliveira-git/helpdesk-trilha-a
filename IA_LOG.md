# Registro do uso de IA

## 06/11/2026 — 
A IA elaborou a base do Helpdesk: Compose, modelo relacional, migração gerada com Prisma, scripts de população e consulta, demonstração de transação e material de estudo. O exemplo de VPN foi escolhido para ligar os passos da apresentação.

## 09/11/2026 — Instalação e teste por Lucas

Clonei o repositório na pasta helpdesk-lucas e configurei minha identidade local no Git.

Adaptei a instalação para usar a porta 55433, permitindo executar um banco separado na mesma máquina. Atualizei docker-compose.yml, .env.example e README.md para documentar essa configuração.

Durante a instalação, ocorreu o erro P1001. Conferi a saída de `docker compose ps` e identifiquei o encaminhamento `55433->5433`. Corrigi o destino para a porta 5432 do PostgreSQL e recriei o contêiner com `docker compose up -d --wait`.

Após a correção, `npm run setup` concluiu a preparação. O comando `npm run seed` informou 5000 chamados de exemplo. O comando `npm run desk -- buscar Rede VPN` retornou chamados com soluções.

Usei a IA para orientar o diagnóstico da conexão, a correção da porta e o registro deste teste.

Contribuição registrada no commit `00d1334`.

## Testes realizados por Gabriel em 06/11/2026

Registro acrescentado em 10/11/2026.

Executei o Helpdesk no Windows, preparei o PostgreSQL pelo Docker e consultei chamados resolvidos da categoria Rede com o termo VPN.

Abri o chamado 5001 em nome de Ana e registrei a resolução em nome de Bruno. Conferi o status RESOLVIDO, a solução preenchida e os dois eventos no histórico.

Repeti a busca por VPN e confirmei que o chamado 5001 apareceu em primeiro lugar.

Testei a persistência com `docker compose down` e, depois, `docker compose up -d --wait`. Ao consultar novamente o chamado, confirmei que a solução e os dois eventos continuavam gravados.

Inicializei o repositório Git, conferi que .env e node_modules estavam ignorados e publiquei o commit inicial `c16a0a6` no GitHub.

Usei a IA para orientar os comandos e explicar os resultados. Nesta atualização, revisei e registrei os testes que executei.

Registro dos testes publicado no commit `37def86`.

## 10/11/2026 — Interface web solicitada por Gabriel

Solicitação: “sera que conseguimos fazer um frontend bom detalhado apresentar pelo cmd acho muito simples”.

A IA implementou uma interface local em HTML, CSS e JavaScript, com painel, filtros, paginação, abertura de chamado, detalhes, histórico, resolução e simulação de falha. Criou uma API com o módulo HTTP nativo do Node.js e extraiu as regras de abertura e resolução para src/chamados.js, compartilhadas entre a API e o terminal.

A IA verificou a criação e a reversão pela interface no navegador. Testou também a API com o PostgreSQL da cópia helpdesk-lucas, incluindo campos inválidos, referências inexistentes, busca, resolução, duas tentativas simultâneas e operações pelo terminal. A transação usa espera de até dez segundos para acomodar concorrência no ambiente local.

O chamado fictício 5002, “VPN • validação da interface”, foi criado durante a verificação visual e resolvido com dois eventos. Os registros temporários dos testes automatizados foram removidos ao final dos testes. A dupla deve ensaiar o roteiro visual documentado no README e compreender as regras compartilhadas antes de apresentar.



PROMPTS USADOS NAS MELHORIAS

Identificamos que o projeto poderia receber melhorias na parte visual, e, ganhar uma função de classificação de chamados. Abaixo estão os prompts utilizados para as alterações:

# Prompt 01 — Refinamento da interface do Helpdesk

## Objetivo

Melhorar a apresentação visual e a usabilidade da interface web existente do Helpdesk, deixando-a mais moderna, consistente e responsiva, sem alterar as regras de negócio nem quebrar as funcionalidades atuais.

## Contexto técnico do projeto

- Frontend: HTML, CSS e JavaScript puro.
- Arquivos principais: `public/index.html`, `public/style.css` e `public/app.js`.
- Backend: Node.js com servidor HTTP nativo em `src/server.js`.
- Banco: PostgreSQL com Prisma.
- A interface já possui sidebar, barra superior, cards de indicadores, filtros, tabela paginada, formulários em dialogs, detalhes do chamado, histórico e base de soluções.
- O visual atual usa uma paleta verde e já possui uma identidade própria. Evolua essa identidade em vez de substituir tudo por um template genérico.

## Instruções

1. Antes de editar, leia integralmente `public/index.html`, `public/style.css` e `public/app.js`.
2. Preserve todos os IDs, nomes de campos, atributos `data-*`, formulários, rotas `/api/...` e comportamentos utilizados pelo JavaScript. Não renomeie elementos que são acessados pelo `getElementById`, seletores CSS ou listeners.
3. Não altere `prisma/schema.prisma`, migrações, `src/server.js`, `src/chamados.js` ou qualquer regra de negócio nesta tarefa.
4. Não remova funcionalidades existentes: abertura de chamado, filtros, paginação, atualização, base de soluções, detalhes, histórico, resolução e simulação de falha da transação devem continuar funcionando.
5. Não adicione frameworks, bibliotecas ou dependências. Trabalhe com HTML, CSS e JavaScript nativos.
6. Faça alterações proporcionais. Evite reescrever todo o frontend se ajustes localizados forem suficientes.

## Melhorias visuais desejadas

- Refinar a hierarquia visual da página: títulos, subtítulos, espaçamentos, alinhamentos e largura do conteúdo.
- Melhorar os cards de indicadores, com números mais destacados, rótulos legíveis e ícones/elementos visuais consistentes. Manter os valores dinâmicos já carregados pela API.
- Aprimorar a tabela de chamados: cabeçalho mais claro, linhas com bom espaçamento, hover discreto, títulos longos tratados sem quebrar o layout e ações fáceis de identificar.
- Padronizar botões primários, secundários, botões de fechar, filtros, campos e estados de foco.
- Melhorar visualmente os estados de chamado aberto e resolvido, mantendo contraste suficiente e sem depender apenas da cor.
- Refinar os dialogs de abertura e detalhes: espaçamento, organização dos campos, títulos e botões.
- Dar mais destaque à conexão com o PostgreSQL e às mensagens de sucesso/erro, sem torná-las excessivamente chamativas.
- Manter a identidade verde atual, usando uma paleta coerente, fundo neutro e contraste adequado.

## Responsividade obrigatória

- Em telas largas, preservar a sidebar lateral e o conteúdo principal.
- Em tablets, reduzir espaçamentos e adaptar a largura dos elementos sem sobreposição.
- Em celulares, transformar a navegação lateral em uma navegação compacta utilizável; se for necessário criar um botão de menu, implemente sua interação em `public/app.js` sem interferir nos listeners existentes.
- A tabela deve continuar utilizável em telas estreitas, podendo usar rolagem horizontal dentro do contêiner, sem estourar a largura da página.
- Os formulários e dialogs devem caber na tela, inclusive em celulares, com botões acessíveis.

## Acessibilidade e qualidade

- Preservar os rótulos dos campos e os atributos ARIA existentes.
- Garantir foco visível ao navegar pelo teclado.
- Não remover estados `:focus-visible`.
- Usar tamanhos de fonte legíveis e contraste adequado.
- Evitar animações excessivas; se houver transições, que sejam discretas.

## Validação antes de concluir

Verifique o código e informe explicitamente:

1. Quais arquivos foram alterados e por quê.
2. Se todos os IDs e nomes de campos usados pelo JavaScript foram preservados.
3. Se a interface continua carregando os indicadores e a lista pela API.
4. Se continuam funcionando: abrir chamado, filtrar, paginar, abrir detalhes, consultar histórico, resolver chamado e simular falha da transação.
5. Como testar a responsividade em desktop, tablet e celular.
6. Se foi necessário alterar JavaScript, explique exatamente o motivo.

Não declare testes como realizados se não tiver executado esses testes. Se não conseguir executar o projeto por falta de banco ou ambiente, informe a limitação e forneça os passos para validação manual.

## Resultado esperado

Entregar uma interface visualmente mais refinada e responsiva, mantendo a identidade atual e todas as funcionalidades existentes. Não implementar prioridades nesta etapa; isso será uma tarefa separada.


# Prompt 02 — Classificação de chamados por prioridade

## Objetivo

Implementar a classificação de chamados por prioridade (BAIXA, MEDIA, ALTA, CRITICA) no Helpdesk, com sugestão automática por palavras-chave na abertura do chamado, exibição na interface web e no terminal, e filtro e ordenação por prioridade.

## Contexto técnico do projeto

- Backend: Node.js com servidor HTTP nativo em `src/server.js`, regras em `src/chamados.js` e comandos do terminal em `src/desk.js`.
- Banco: PostgreSQL com Prisma. O schema já possuía os modelos Usuario, Categoria, Chamado e HistoricoStatus.
- Frontend: HTML, CSS e JavaScript puro em `public/index.html`, `public/app.js` e `public/style.css`.
- O repositório é compartilhado com um colega, que trabalha em outra parte do projeto. Não alterar o que já existe nem as migrações anteriores.

## Instruções

1. Antes de editar, ler os arquivos atuais: `prisma/schema.prisma`, `src/chamados.js`, `src/server.js`, `src/desk.js`, `public/index.html` e `public/app.js`.
2. No schema, apenas acrescentar o enum `Prioridade`, o campo `prioridade` em `Chamado` com padrão `MEDIA` (para os chamados já existentes continuarem válidos) e um índice por prioridade e status. Gerar uma migração nova com `npx prisma migrate dev --name adiciona_prioridade`, sem editar migrações anteriores.
3. Em `src/chamados.js`, criar a função `sugerirPrioridade(titulo, descricao)`, que compara o texto (em minúsculas e sem acentos) com listas de palavras-chave e retorna CRITICA, ALTA, BAIXA ou, na ausência de correspondência, MEDIA. Aceitar uma prioridade informada na abertura do chamado, validá-la e, se não vier, usar a sugestão. Não alterar `resolverChamado`.
4. Na API, aceitar os filtros `prioridade` e `ordem=prioridade` na listagem, validando os valores, sem alterar as rotas existentes.
5. No terminal, mostrar a prioridade ao abrir um chamado, aceitar a prioridade como argumento opcional e criar o comando `fila`, que lista os chamados abertos do mais urgente ao menos urgente.
6. Na interface, adicionar a coluna Prioridade com selo que combine ícone e texto (sem depender apenas da cor), os filtros de prioridade e ordenação, e o campo de prioridade no formulário de abertura com a opção "Sugerir automaticamente". Preservar todos os IDs, formulários e comportamentos já usados pelo JavaScript.
7. Não adicionar bibliotecas nem dependências.

## Validação antes de concluir

Informar quais arquivos foram alterados e por quê, confirmar que as regras de resolução e a simulação de falha da transação continuam intactas e indicar como testar. Não declarar testes como realizados sem tê-los executado.

## Resultado esperado

Chamados classificados por prioridade, com sugestão automática, visíveis e filtráveis na interface e no terminal, sem quebrar as funcionalidades existentes.

## Registro da implementação e dos testes

Data: 08/12/2026.

A IA gerou o código de acordo com o prompt acima. Arquivos alterados: `prisma/schema.prisma`, `src/chamados.js`, `src/server.js`, `src/desk.js`, `public/index.html`, `public/app.js` e `public/style.css` (bloco de estilos acrescentado no final). Arquivo novo: a migração `prisma/migrations/20261209010441_adiciona_prioridade`. O arquivo `migration_lock.toml` foi restaurado para a versão original antes do commit.

Os testes foram executados por mim (Gabriel) no meu computador, com o PostgreSQL no Docker:

- A migração foi aplicada sem erro e o SQL gerado cria o enum, a coluna com padrão `MEDIA` e o índice.
- A função `sugerirPrioridade` retornou ALTA para "VPN pede senha em loop", CRITICA para "Servidor fora do ar" e BAIXA para "Dúvida sobre impressora".
- No terminal, `abrir` informou a prioridade (no meu banco local, o chamado de teste 5001 como CRITICA e o 5002 como BAIXA), e `fila` e `fila CRITICA` listaram os chamados na ordem esperada.
- Na interface, conferi a coluna Prioridade, a ordenação "Mais urgentes", o filtro por prioridade e a abertura de chamado com sugestão automática, que classificou "Sem acesso ao e-mail" como Alta.
- Os 5000 chamados do seed ficaram como Média, pelo valor padrão.

Os chamados de teste criados no meu banco local (incluindo o da sugestão automática) são fictícios e serviram apenas para validar a funcionalidade.