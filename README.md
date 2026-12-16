# Ficha de Agente — Triangle Agency

Ficha de personagem simples, gratuita e rápida para o RPG **Triangle Agency**, para uso diário de qualquer fã. Também é um projeto pessoal de aprendizado em programação.

> **Projeto de fã, não oficial.** Triangle Agency e seu conteúdo pertencem aos seus respectivos autores e editoras. Este repositório contém apenas código próprio: não inclui o PDF da ficha oficial, textos do livro nem imagens do jogo.

**Site:** `https://gustavo-juliao.github.io/ficha-triangle-agency/`

---

## O que a ficha faz hoje (Fase 1)

A ficha roda direto no navegador, sem servidor, sem conta e sem instalar nada. Tudo é salvo automaticamente no seu aparelho.

| Aba | O que tem |
| --- | --- |
| **Ficha** | Nome, pronomes, Cargo (lista com os 10 cargos), reputação, ARC (Anomalia, Realidade e Competência escolhidas em listas de 9 opções, com triângulos que levam à aba correspondente), contadores de Méritos, Deméritos e Burnout, Gatilho de Realidade com contador de 4 marcas, Alívio de Burnout, Diretriz Primária, Comportamentos Sancionados e as Garantias de Qualidade (9 Qualidades, cada uma com máximo e triângulos marcáveis) |
| **Equilíbrio** | Os três medidores (Competência, Realidade, Anomalia) com 30 caixas e os códigos de cada caixa, contadores de MVP e Regime Probatório, e indicação aproximada do cargo pela posição em Competência |
| **Habilidades** | Cartões de Habilidade de Anomalia (gatilho, qualidade, sucesso, falha, efeito especial, Praticada, linhas P e R). Três cartões iniciais, com opção de adicionar mais |
| **Requisições** | Cartões de Requisições e Benefícios (nome, página/código, efeito). Seis iniciais, com opção de adicionar mais |
| **Relacionamentos** | Cartões com nome, interpretado por, descrição, Conexão de 0 a 9, Bônus de Conexão e Ativo. Seis iniciais, com opção de adicionar mais |
| **Medidores** | 5 medidores personalizados (3 de 15 caixas e 2 de 30) e 4 contadores livres |
| **Boas-vindas** | As 7 perguntas de apresentação, observações, foto do agente, contato de emergência e salário anual |

### Recursos gerais

- **Salvamento automático** no navegador (LocalStorage) a cada alteração.
- **Exportar JSON:** baixa a ficha em um arquivo (por exemplo, `John_Walker.json`).
- **Importar JSON:** restaura uma ficha exportada. Pede confirmação antes de substituir a atual e recusa arquivos inválidos.
- **Imprimir:** gera todas as abas em sequência; use "Salvar como PDF" no diálogo de impressão.
- **Nova ficha:** limpa tudo, com confirmação.
- **Foto do agente:** redimensionada automaticamente para não estourar o espaço do navegador.
- **Responsivo:** funciona em computador e celular.

> **Atenção:** a ficha fica guardada apenas no navegador e no aparelho em que foi preenchida. Limpar os dados do site apaga a ficha. Exporte um JSON de vez em quando como backup.

---

## Como usar

**Online:** abra o link do site acima.

**No seu computador:**

1. Baixe `index.html`, `style.css` e `app.js` na mesma pasta.
2. Abra o `index.html` no navegador (duplo clique).

> Quando o código for dividido em módulos (Nível 2 do roadmap), será preciso um servidor local simples, como a extensão Live Server do VS Code. Este README será atualizado nesse momento.

---

## Como funciona por dentro

O projeto usa **HTML, CSS e JavaScript puro**, sem frameworks e sem etapa de build.

```text
Ação do usuário  →  atualiza o objeto "state"  →  paint() redesenha a tela  →  salvar() grava no LocalStorage
```

- **Um único objeto de dados.** Toda a ficha vive em um objeto JSON (`state`), criado pela função `novo()`. Exportar, importar e, no futuro, sincronizar com a nuvem são operações sobre esse mesmo objeto.
- **Ligação entre tela e dados.** Cada campo tem um atributo `data-k` com o caminho do dado (por exemplo, `garantias.0.valor`). Duas funções pequenas, `getP` e `setP`, leem e gravam qualquer caminho, então um único ouvinte de eventos atende a ficha inteira.
- **Importação segura.** A função `normalizar()` mescla o JSON recebido com uma ficha vazia, preenchendo campos que faltam e descartando o que não pertence à ficha.
- **Versão dos dados.** O campo `versao` permite migrar fichas antigas quando o formato mudar.

- **Automação por escolha de ARC.** Ao escolher uma Anomalia, a ficha preenche as 3 primeiras Habilidades; ao escolher uma Realidade, preenche Gatilho, Alívio de Burnout e o nome do contador de 4 marcas; ao escolher uma Competência, preenche a Diretriz Primária e os Comportamentos Sancionados. Ao trocar de opção, só é substituído o texto que veio da opção anterior: o que a pessoa escreveu por conta própria é preservado.
- **Links internos.** Cada aba tem um endereço (`#hab`, `#rel`, `#req`...), então os triângulos A, R e C levam a Habilidades, Relacionamentos e Requisições, e o botão "voltar" do navegador funciona entre abas.

### Estrutura atual

| Arquivo | Função |
| --- | --- |
| `index.html` | Estrutura da página |
| `style.css` | Estilos e layout de impressão |
| `app.js` | Dados, renderização, eventos, LocalStorage e importação/exportação |
| `arc-dados.js` | Nomes e textos das 9 Anomalias, 9 Realidades e 9 Competências usados pela automação |

---

## Roadmap

O projeto é desenvolvido em níveis de aprendizado. Cada nível termina com uma entrega pública e uma versão marcada.

- [x] **Fase 1 — Site estático:** todas as abas, LocalStorage, exportar/importar JSON, impressão
- [ ] **Nível 1 — Entender e documentar:** código comentado e `docs/COMO-FUNCIONA.md`
- [ ] **Nível 2 — Qualidade do código:** módulos ES, regras do jogo separadas da interface, validação e migração de versão, ESLint e Prettier
- [ ] **Nível 3 — Novas funcionalidades** (`v1.0.0`):
  - [ ] Rolador de dados com histórico
  - [ ] Tema claro/escuro
  - [ ] Múltiplas fichas (criar, duplicar, excluir)
  - [ ] Rolagem ligada ao valor da Qualidade
  - [ ] Acessibilidade (teclado, leitores de tela, contraste)
  - [ ] Desfazer e refazer
  - [ ] Regras automáticas no Equilíbrio
  - [ ] Visual mais próximo da ficha impressa (SVG)
- [ ] **Nível 4 — Nuvem com Firebase** (`v2.0.0`):
  - [ ] Login com Google (Firebase Authentication)
  - [ ] Fichas na conta, sincronizadas entre dispositivos (Firestore)
  - [ ] Regras de segurança: cada pessoa acessa só as próprias fichas
  - [ ] Modo offline continua funcionando sem login
- [ ] **Nível 5 — Multiusuário** (`v3.0.0`):
  - [ ] Link de leitura para compartilhar uma ficha
  - [ ] Campanhas com código de convite
  - [ ] Painel do mestre com atualização em tempo real
  - [ ] Edição controlada de campos pelo mestre
  - [ ] Histórico de alterações
- [ ] **Nível 6 — Profissionalização** (`v4.0.0`):
  - [ ] Testes automatizados e integração contínua (GitHub Actions)
  - [ ] PWA: instalável no celular e utilizável offline
  - [ ] Textos traduzíveis (pt-BR e en)
  - [ ] Auditoria Lighthouse e guia de contribuição

### Estrutura planejada

```text
ficha-triangle-agency/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── index.html
├── src/            (módulos: state, storage, render, events, firebase)
├── docs/           (COMO-FUNCIONA.md, APRENDIZADOS.md, imagens)
└── .github/        (modelos de issue e workflows de CI)
```

---

## Limitações conhecidas

- As faixas de cargo no medidor de Competência (`CARGOS` em `app.js`) são aproximadas e precisam ser conferidas com o livro.
- O "Efeito especial" das habilidades é um campo de texto simples.
- Os contadores da aba Medidores usam botões − e + em vez de riscos de contagem.
- Sem login, a ficha existe só no navegador em que foi criada (isso muda no Nível 4).

---

## Tecnologias

- **HTML, CSS e JavaScript puro:** funciona direto no navegador, sem servidor e fácil de entender e manter.
- **LocalStorage:** salvamento automático sem custo e sem infraestrutura.
- **GitHub Pages:** hospedagem gratuita para site estático.
- **Firebase (planejado):** autenticação e banco de dados na nuvem, sem criar servidor próprio.

---

## Sobre o desenvolvimento e o uso de IA

Este é meu primeiro projeto próprio. A primeira versão do código foi gerada com ajuda de IA, e o objetivo do projeto é **estudar, entender, refatorar e estender** esse código por conta própria. O processo de aprendizado fica registrado em `docs/APRENDIZADOS.md` e nos Pull Requests.

---

## Contribuindo

Sugestões e Pull Requests são bem-vindos. Abra uma *issue* para relatar erros, apontar divergências com as regras ou propor melhorias.

## Licença

Código sob licença MIT (ver `LICENSE`). Isso vale apenas para o código deste repositório e **não** para o nome, a identidade visual ou o conteúdo de Triangle Agency.
