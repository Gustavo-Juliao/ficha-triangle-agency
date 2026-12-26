(() => {
"use strict";

/* ============ Constantes ============ */
const KEY = "triangle-agency:personagem:v1";
const QUALIDADES = ["Atenção","Duplicidade","Dinamismo","Empatia","Iniciativa","Persistência","Presença","Profissionalismo","Sutileza"];

// Códigos impressos em cada caixa dos medidores de Equilíbrio (caixa 1 a 30).
// Conferir com o livro: se algum estiver errado, é só ajustar aqui.
const CODES = {
  competencia: {3:"A3",6:"D4",9:"G3",12:"J3",15:"N3",18:"Q3",21:"T3",24:"W8",27:"Y2"},
  realidade:   {1:"C4",4:"L11",8:"E2",10:"O4",14:"T6",16:"V2",20:"X3",22:"H5",26:"E3"},
  anomalia:    {1:"H4",2:"H3",5:"U2",7:"X2",11:"N1",13:"Q2",17:"L10",19:"G8",23:"A7"}
};
// Faixa aproximada de cada cargo ao longo do medidor de Competência
const CARGOS = [[1,"Estagiário"],[3,"Associado"],[6,"Associado Sênior"],[9,"Diretor Assistente"],[12,"Diretor"],
  [16,"Diretor Regional"],[19,"Vice-Presidente"],[22,"Vice-Presidente Sênior"],[25,"Vice-Presidente Executivo"],[28,"Presidente"]];

/* Reputação na Agência: frase conforme os Deméritos (10 ou mais = última) */
const REPUTACAO = [
  "Boa reputação", "Precisa melhorar", "Precisa de sérias melhorias", "“Aquele” funcionário",
  "Sozinho no almoço", "Alvo de agressividade passiva", "Desconvidado para as festas",
  "Esperávamos tanto do senhor", "Ainda há tempo de mudar", "Por favor, não faça isso",
  "ACESSO À SALA DE FROZEN YOGURT REVOGADO"
];
const reputacaoPara = (d, desligado) => desligado ? "DESLIGADO" :  REPUTACAO[Math.min(Math.max(Math.floor(Number(d)) || 0, 0), 10)];
const TROQUE_GATILHO = "Escolha uma nova Realidade";
const TROQUE_GATILHO_ANTIGO = "Troque o gatilho de realidade";   // texto da versão anterior (só para migrar fichas)
// Foto padrão (silhueta) enquanto a pessoa não escolhe uma imagem
const FOTO_PADRAO = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#e9e6f2"/>' +
  '<circle cx="50" cy="38" r="16" fill="#7a7391"/><path d="M20 86c0-17 13-27 30-27s30 10 30 27z" fill="#7a7391"/></svg>');
const polaroid = tam => `<div class="pol ${tam}"><button type="button" class="pol-btn" data-act="pol-open" title="Clique para ver ou trocar a foto" aria-label="Foto do personagem: ver ou trocar"><img class="pol-img" alt=""><span class="pol-nome"></span></button></div>`;
const CARGO_OPCOES = CARGOS.map(c => c[1]);

// Dados de Anomalia/Realidade/Competência: vêm de arc-dados.js
const ARC = Object.assign({anomalia: [], realidade: [], competencia: []}, window.ARC_DADOS);
const opcaoArc = (tipo, id) => ARC[tipo].find(o => o.id === id) || null;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const TABS = [["ficha","Ficha"],["eq","Equilíbrio"],["hab","Habilidades"],["req","Requisições"],["rel","Relacionamentos"],["med","Medidores"],["bv","Boas-vindas"]];

const BV_PERGUNTAS = [
  ["q1","Como o senhor entrou em contato com sua Anomalia?"],
  ["q2","Como a Agência encontrou o senhor?"],
  ["q3","Os poderes do senhor têm alguma manifestação visual única?"],
  ["q4","Como o senhor toma café?"],
  ["q5","Descreva a experiência profissional anterior do senhor."],
  ["q6","Qual é o nível de familiaridade do senhor com Adobe, Excel e Google Suite?"],
  ["q7","Que contribuição o senhor traz para um ambiente de trabalho colaborativo?"]
];

/* ============ Modelo de dados ============ */
const F = {
  habilidades: () => ({nome:"",gatilho:"",qualidade:"",sucesso:"",falha:"",especial:"",p:"",pagina:"",praticada:false,
    r:[{t:"",m:0,n:""},{t:"",m:0,n:""}]}),
  requisicoes: () => ({nome:"",codigo:"",efeito:""}),
  relacionamentos: () => ({nome:"",interprete:"",descricao:"",conexao:0,bonus:"",ativo:false})
};
const MIN = {habilidades:3, requisicoes:6, relacionamentos:6};
const mk = n => ({nome:"",max:n,valor:0,n});
const rep = (n, fn) => Array.from({length:n}, fn);

function novo() {
  const bv = {obs:"",salario:"",emergencia:"",emergRel:"",foto:""};
  BV_PERGUNTAS.forEach(([k]) => bv[k] = "");
  return {
    versao: 1,
    basico: {nome:"",pronomes:"",cargo:"",desligado:false},
    arc: {anomalia:"",realidade:"",competencia:"",bloqueadas:[],anterior:""},
    cont: {meritos:0,demeritos:0,burnout:0},
    txt: {gatilho:"",alivio:"",diretriz:"",comp:["","",""],compOk:[false,false,false],contagem:0,esgotado:false},
    garantias: QUALIDADES.map(() => ({valor:0,max:0})),
    eq: {mvp:0,probatorio:0,competencia:0,realidade:0,anomalia:0},
    habilidades: rep(MIN.habilidades, F.habilidades),
    requisicoes: rep(MIN.requisicoes, F.requisicoes),
    relacionamentos: rep(MIN.relacionamentos, F.relacionamentos),
    medidores: rep(3, () => mk(15)).concat(rep(2, () => mk(30))),
    contadores: rep(4, () => ({nome:"",max:"",valor:0})),
    boasVindas: bv
  };
}

/* ============ Utilidades ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const getP = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
function setP(o, p, v) {
  const ks = p.split("."), last = ks.pop();
  ks.reduce((a, k) => a[k], o)[last] = v;
}
function merge(base, d) {
  if (d == null || typeof d !== "object") return base;
  const out = Array.isArray(base) ? base.slice() : {...base};
  for (const k of Object.keys(base)) {
    const b = base[k], v = d[k];
    if (v === undefined) continue;
    if (Array.isArray(b)) out[k] = Array.isArray(v) ? v : b;
    else if (b && typeof b === "object") out[k] = merge(b, v);
    else out[k] = tipar(b, v);
  }
  return out;
}
// Mantém o tipo do valor padrão: texto continua texto, número continua número, etc.
function tipar(b, v) {
  if (typeof b === "string") return typeof v === "string" ? v : (typeof v === "number" && Number.isFinite(v)) ? String(v) : b;
  if (typeof b === "number") { const n = typeof v === "string" && v.trim() !== "" ? Number(v) : v; return typeof n === "number" && Number.isFinite(n) ? n : b; }
  if (typeof b === "boolean") return typeof v === "boolean" ? v : b;
  return v;
}
/* ===== Validação de dados: tudo que entra (arquivo importado, ficha salva, digitação) passa por aqui ===== */
const FOTO_OK = /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/;   // só imagem embutida; nunca endereço externo
const FOTO_MAX = 2000000;                                                    // caracteres (~1,5 MB)
const inteiro = (v, min, max, pad = min) => { const n = Math.trunc(Number(v)); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : pad; };
const listaFixa = (l, n, pad) => Array.from({length: n}, (_, i) => {
  const x = Array.isArray(l) ? l[i] : undefined;
  return typeof pad === "boolean" ? x === true : typeof x === "string" ? x : pad;
});
function normalizar(dados) {
  const s = merge(novo(), dados);
  // números da Ficha: inteiros dentro de limites
  for (const k of ["meritos", "demeritos", "burnout"]) s.cont[k] = inteiro(s.cont[k], 0, 999);
  s.eq.mvp = inteiro(s.eq.mvp, 0, 999); s.eq.probatorio = inteiro(s.eq.probatorio, 0, 999);
  s.txt.contagem = inteiro(s.txt.contagem, 0, 4);
  s.txt.comp = listaFixa(s.txt.comp, 3, ""); s.txt.compOk = listaFixa(s.txt.compOk, 3, false);
  const idsRealidade = ARC.realidade.map(r => r.id);
  s.arc.bloqueadas = [...new Set((Array.isArray(s.arc.bloqueadas) ? s.arc.bloqueadas : []).filter(x => idsRealidade.includes(x)))];
  if (!idsRealidade.includes(s.arc.anterior)) s.arc.anterior = "";
  const f = s.boasVindas.foto;
  if (typeof f !== "string" || f.length > FOTO_MAX || !FOTO_OK.test(f)) s.boasVindas.foto = "";
  for (const l of Object.keys(F)) s[l] = s[l].map(it => merge(F[l](), it));
  if (s.txt.gatilho === TROQUE_GATILHO_ANTIGO || s.txt.gatilho === TROQUE_GATILHO) s.txt.gatilho = "";   // versão anterior trocava o texto pelo aviso
  if (s.txt.contagem >= 4) s.txt.esgotado = true;
  s.medidores = s.medidores.map(m => merge(mk(15), m));
  s.contadores = s.contadores.map(c => merge({nome:"",max:"",valor:0}, c));
  s.garantias = QUALIDADES.map((_, i) => {
    const g = merge({valor:0,max:0}, s.garantias[i]);
    g.max = inteiro(g.max, 0, 9); g.valor = inteiro(g.valor, 0, 9);
    if (g.max > 0 && g.valor > g.max) g.valor = g.max;   // com máximo definido, o valor não passa dele
    return g;
  });
  return s;
}

/* ============ Estado e persistência ============ */
let state = carregar();
const abaValida = id => TABS.some(([t]) => t === id);
let tab = abaValida(location.hash.slice(1)) ? location.hash.slice(1) : "ficha";
let timer, pendente = false;

function carregar() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalizar(JSON.parse(raw));
  } catch (e) { console.warn("Não foi possível carregar a ficha salva.", e); }
  return novo();
}
function salvar() {
  clearTimeout(timer);
  pendente = true;
  timer = setTimeout(gravar, 250);
}
function gravar() {
  clearTimeout(timer);
  pendente = false;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    $("#status").textContent = "Salvo às " + new Date().toLocaleTimeString("pt-BR", {hour:"2-digit",minute:"2-digit"});
    pintarTres($("#status"));
  } catch (e) {
    $("#status").textContent = "Erro ao salvar (espaço cheio?). Exporte um JSON.";
  }
}
// Se a aba for fechada ou trocada antes dos 250 ms, grava na hora para não perder a última edição.
window.addEventListener("pagehide", () => { if (pendente) gravar(); });
document.addEventListener("visibilitychange", () => { if (document.hidden && pendente) gravar(); });

/* ============ Helpers de HTML ============ */
/* Campos de texto são elementos editáveis (div contenteditable), não <input>/<textarea>: assim o 3
   pode ser pintado de vermelho no próprio texto (CSS Custom Highlight), sem camada por cima. */
const semTags = t => String(t).replace(/<[^>]+>/g, "");
const ed = (k, {rows = 1, ph = "", nome = "", estilo = ""} = {}) =>
  `<div class="ed${rows > 1 ? " multi" : ""}" contenteditable="plaintext-only" role="textbox"${rows > 1 ? ' aria-multiline="true"' : ""} spellcheck="false" data-k="${k}" data-ph="${esc(ph)}" aria-label="${esc(semTags(nome))}" style="--rows:${rows};${estilo}"></div>`;
const edNum = (k, {min = 0, max = 999, nome = ""} = {}) =>
  `<span class="numw"><div class="ed num" contenteditable="plaintext-only" role="spinbutton" inputmode="numeric" spellcheck="false" data-k="${k}" data-min="${min}" data-max="${max}" aria-label="${esc(semTags(nome))}" aria-valuemin="${min}" aria-valuemax="${max}"></div>` +
  `<span class="steps"><button type="button" data-act="step" data-d="1" tabindex="-1" aria-label="Aumentar ${esc(semTags(nome))}">▲</button><button type="button" data-act="step" data-d="-1" tabindex="-1" aria-label="Diminuir ${esc(semTags(nome))}">▼</button></span></span>`;
const fld = (k, label, o = {}) => `<label class="fld"><span>${label}</span>${ed(k, {...o, nome: label})}</label>`;
const area = (k, label, rows = 3) => `<label class="fld"><span>${label}</span>${ed(k, {rows, nome: label})}</label>`;
const seg = (k, n, cls = "") => `<div class="seg ${cls}" data-k="${k}" data-n="${n}">` +
  rep(n, (_, i) => `<button type="button" data-i="${i + 1}" aria-label="${i + 1}">${cls.includes("num") ? i + 1 : ""}</button>`).join("") + `</div>`;
// Dropdown. "opcoes" aceita textos ou objetos {id, nome}. Se a ficha tiver um valor
// que não está na lista (ficha antiga ou importada), ele é mantido como opção extra.
const sel = (k, label, opcoes) => {
  const lista = opcoes.map(o => typeof o === "string" ? [o, o] : [o.id, o.nome]);
  const atual = getP(state, k);
  if (atual && !lista.some(([v]) => v === atual)) lista.push([atual, atual]);
  return `<label class="fld"><span>${label}</span><select data-k="${k}"><option value="">—</option>` +
    lista.map(([v, n]) => `<option value="${esc(v)}">${esc(n)}</option>`).join("") + `</select></label>`;
};
// Triângulo ARC (link para a aba correspondente) + dropdown
const arcRow = (cls, letra, tipo, label, aba, destino) =>
  `<div class="arc-row ${cls}"><a class="arc-ico" href="#${aba}" data-tab="${aba}" title="Ir para ${destino}" aria-label="Ir para ${destino}">${letra}</a>` +
  sel(`arc.${tipo}`, label, ARC[tipo]) + `</div>`;
const delBtn = (lista, i) => lista && getP(state, lista).length > MIN[lista]
  ? `<button type="button" class="item-del" data-del="${lista}:${i}" title="Remover">✕</button>` : "";

function track(kind) {
  const row = (a, b, rev) => `<div class="row ${rev ? "rev" : ""}">` +
    rep(b - a + 1, (_, j) => { const i = a + j; const c = CODES[kind][i];
      return `<button type="button" class="box" data-i="${i}" aria-label="Caixa ${i}">${c ? `<small>${c}</small>` : ""}</button>`; }).join("") + `</div>`;
  return `<div class="track ${kind}" data-k="eq.${kind}" data-n="30">${row(1, 15)}${row(16, 30, true)}</div>`;
}

/* ============ Seções ============ */
function secFicha() {
  const q = QUALIDADES.map((nome, i) => `<div class="qual"><strong>${nome}</strong>
      ${edNum(`garantias.${i}.max`, {max: 9, nome: "Máximo de " + nome})}
      ${seg(`garantias.${i}.valor`, 9, "tri")}</div>`).join("");
  return `
  <div class="grid2">
    <div class="card">
      ${polaroid("lg")}
      ${fld("basico.nome","Nome do Personagem",{ph:"Insira seu nome"})}
      ${fld("basico.pronomes","Pronomes")}
      ${sel("basico.cargo","Cargo na Agência",CARGO_OPCOES)}
      <div class="fld"><span>Reputação na Agência</span><output id="reputacao-txt" class="rep"></output></div>
    </div>
    <div class="card">
      ${arcRow("a","A","anomalia","Anomalia","hab","Habilidades de Anomalia")}
      ${arcRow("r","R","realidade","Realidade","rel","Relacionamentos")}
      ${arcRow("c","C","competencia","Competência","req","Requisições")}
    </div>
  </div>

  <div class="counters">
    <div class="counter m">${edNum("cont.meritos", {nome: "Méritos"})}<strong>Méritos</strong></div>
    <div class="counter d">${edNum("cont.demeritos", {nome: "Deméritos"})}<strong>Deméritos</strong></div>
    <div class="counter b">${edNum("cont.burnout", {nome: "Burnout Adicional"})}<strong>Burnout Adicional</strong></div>
  </div>

  <div class="grid2">
    <div>
      <div class="rule r"><h3>▶ Gatilho de Realidade</h3><p class="hint">O GM pode ativar isso gastando 3 de Caos.</p>
        ${ed("txt.gatilho", {rows: 4, nome: "Gatilho"})}
        <div class="gatilho-fim" id="gatilho-fim" hidden><s></s> <b>${TROQUE_GATILHO}</b></div>
        <div class="contagem"><strong id="contagem-label">Contagem</strong>${seg("txt.contagem", 4, "num")}</div></div>
      <div class="rule r"><h3>▶ Alívio de Burnout</h3><p class="hint">Marque isto para ver se o senhor consegue cancelar seu Burnout.</p>
        ${ed("txt.alivio", {rows: 4, nome: "Alívio de Burnout"})}</div>
      <div class="rule c"><h3>▶ Diretriz Primária</h3><p class="hint">O senhor recebe 1 Demérito se:</p>
        ${ed("txt.diretriz", {rows: 4, nome: "Diretriz"})}</div>
      <div class="rule c"><h3>▶ Comportamentos Sancionados</h3><p class="hint">O senhor recebe 1 Mérito ao fazer uma destas coisas:</p>
        ${[0,1,2].map(i => `<div class="comp-row">
          <button type="button" class="comp-btn" data-act="comp" data-idx="${i}" title="Registrar: +1 Mérito" aria-label="Registrar comportamento ${i + 1}: +1 Mérito">+1</button>
          ${ed(`txt.comp.${i}`, {rows: 2, ph: `Comportamento ${i + 1}`, nome: `Comportamento sancionado ${i + 1}`})}
          <input type="checkbox" class="comp-ok" data-k="txt.compOk.${i}" data-idx="${i}" title="Marcado pelo botão +1. Clique para desmarcar, se foi por engano" aria-label="Comportamento ${i + 1} realizado nesta missão">
        </div>`).join("")}
        <p class="hint">Se o senhor fizer os 3 em uma única missão, receberá 3 Méritos adicionais.</p>
</div>
    </div>
    <div class="card c">
      <h3>Garantias de Qualidade</h3>
      <p class="hint">Campo pequeno = máximo da Qualidade. Clique nos triângulos para marcar.</p>
      <div class="qual qual-head"><span></span><span>MÁX.</span><span></span></div>
      ${q}
    </div>
  </div>`;
}

function secEq() {
  return `
  <h2>Equilíbrio entre Vida Profissional e Pessoal</h2>
  <p class="hint">Ao marcar uma caixa num medidor, risque uma no final de cada um dos outros (limite de 1 caixa por Tempo disponível após a Missão). Consulte os Documentos com Bloqueio Lúdico dos códigos marcados.</p>
  <div class="eq-top">
    <div class="counter"><strong>MVP</strong>${edNum("eq.mvp", {nome: "MVP"})}<span class="hint">vezes que recebeu</span></div>
    <div class="counter"><strong>Regime Probatório</strong>${edNum("eq.probatorio", {nome: "Regime Probatório"})}<span class="hint">vezes que recebeu</span></div>
  </div>
  <div class="card c" style="margin-top:1rem">
    <div class="meter-h"><h3 class="c">Competência</h3><span class="pos" id="pos-competencia"></span></div>
    ${track("competencia")}
    <p class="hint">Ao marcar uma caixa: +1 nas Garantias de Qualidade Máximas em qualquer Qualidade (até 9) e depois 3 Méritos. Com MVP da Missão: marque 1 caixa aqui sem riscar as dos outros medidores.</p>
  </div>
  <div class="card r">
    <div class="meter-h"><h3 class="r">Realidade</h3><span class="pos" id="pos-realidade"></span></div>
    ${track("realidade")}
    <p class="hint">Ao marcar uma caixa: +1 de Conexão em qualquer Relacionamento; repita para cada Relacionamento em Rede. Sem MVP nem Regime Probatório na Missão: +1 de Conexão em qualquer Relacionamento.</p>
  </div>
  <div class="card a">
    <div class="meter-h"><h3 class="a">Anomalia</h3><span class="pos" id="pos-anomalia"></span></div>
    ${track("anomalia")}
    <p class="hint">Ao marcar uma caixa: marque Praticada em uma Habilidade de Anomalia, ou escolha "Ser Conhecido" conforme o livro. Com Regime Probatório: marque 1 caixa aqui sem riscar as dos outros medidores.</p>
  </div>`;
}

function cardHab(h, i) {
  const quals = `<option value="">—</option>` + QUALIDADES.map(q => `<option>${q}</option>`).join("");
  return `<div class="card item a">
    <div class="item-head">
      ${fld(`habilidades.${i}.nome`,"Habilidade")}
      ${area(`habilidades.${i}.gatilho`,"Gatilho",2)}
      <label class="fld" style="max-width:11rem"><span>Qualidade</span><select data-k="habilidades.${i}.qualidade">${quals}</select></label>
      ${delBtn("habilidades", i)}
    </div>
    <div class="two">
      <div>
        ${area(`habilidades.${i}.sucesso`,"✔ Em caso de sucesso,",3)}
        ${area(`habilidades.${i}.especial`,"★ Efeito especial",3)}
      </div>
      <div>
        ${area(`habilidades.${i}.falha`,"✖ Em caso de falha,",3)}
        <div class="box-soft">
          <div class="rline" style="grid-template-columns:2rem 1fr auto 5rem"><strong>P:</strong>
            ${ed(`habilidades.${i}.p`, {rows: 2, nome: "Pergunta"})}
            <label class="chk"><input type="checkbox" data-k="habilidades.${i}.praticada">Praticada?</label>
            ${ed(`habilidades.${i}.pagina`, {ph: "Pág. #", nome: "Página"})}</div>
          ${[0,1].map(j => `<div class="rline"><strong>R:</strong>
            ${ed(`habilidades.${i}.r.${j}.t`, {rows: 2, nome: "Resposta"})}
            ${seg(`habilidades.${i}.r.${j}.m`, 3, "small")}
            ${ed(`habilidades.${i}.r.${j}.n`, {nome: "Número"})}</div>`).join("")}
        </div>
      </div>
    </div>
  </div>`;
}
const secHab = () => `<h2>Habilidades de Anomalia</h2>` +
  state.habilidades.map(cardHab).join("") + `<button type="button" class="add" data-add="habilidades">+ Adicionar habilidade</button>`;

const secReq = () => `<h2>Requisições &amp; Benefícios de Trabalho e Vida Pessoal</h2><div class="grid2">` +
  state.requisicoes.map((_, i) => `<div class="card item c">
    <div class="item-head">${fld(`requisicoes.${i}.nome`,"Nome")}${fld(`requisicoes.${i}.codigo`,"Página/Código PD",{estilo:"max-width:9rem"})}${delBtn("requisicoes", i)}</div>
    ${area(`requisicoes.${i}.efeito`,"Efeito",5)}</div>`).join("") +
  `</div><button type="button" class="add" data-add="requisicoes">+ Adicionar requisição</button>`;

const secRel = () => `<h2>Relacionamentos</h2><div class="grid2">` +
  state.relacionamentos.map((_, i) => `<div class="card item r rel">
    <div class="item-head">${fld(`relacionamentos.${i}.nome`,"Nome")}${fld(`relacionamentos.${i}.interprete`,"Interpretado por")}${delBtn("relacionamentos", i)}</div>
    ${fld(`relacionamentos.${i}.descricao`,"Descrição")}
    <span class="hint">Conexão (0–9) · clique para marcar · "Em Rede" a partir do 7</span>
    ${seg(`relacionamentos.${i}.conexao`, 9, "circ")}
    ${area(`relacionamentos.${i}.bonus`,"Bônus de Conexão",2)}
    <label class="chk"><input type="checkbox" data-k="relacionamentos.${i}.ativo">Ativo</label>
  </div>`).join("") +
  `</div><button type="button" class="add" data-add="relacionamentos">+ Adicionar relacionamento</button>`;

const secMed = () => `<h2>Medidores Personalizados</h2>
  <p class="hint">Crie medidores adicionais para o seu Agente ou sua Filial.</p>` +
  state.medidores.map((m, i) => `<div class="card meter-card"><div class="head">${fld(`medidores.${i}.nome`,"Nome")}${fld(`medidores.${i}.max`,"Máx.")}</div>
    ${seg(`medidores.${i}.valor`, m.n || 15)}</div>`).join("") +
  `<h3>Contadores</h3><div class="grid2">` +
  state.contadores.map((_, i) => `<div class="card tally">
    ${fld(`contadores.${i}.nome`,"Nome")}${fld(`contadores.${i}.max`,"Máx.")}
    <div class="ctl"><button type="button" data-act="inc" data-path="contadores.${i}.valor" data-d="-1">−</button>
      <span class="view" data-k="contadores.${i}.valor"></span>
      <button type="button" data-act="inc" data-path="contadores.${i}.valor" data-d="1">+</button></div></div>`).join("") + `</div>`;

const secBv = () => `<h2>Boas-vindas, Agente!</h2>
  <div class="grid2"><div>
    ${BV_PERGUNTAS.map(([k, p], i) => `<div class="q">${area(`boasVindas.${k}`, `<b>${i + 1}.</b> ${p}`, 3)}</div>`).join("")}
    ${area("boasVindas.obs","Observações Adicionais",3)}
  </div><div>
    <div class="card"><div class="photo"><img id="foto" alt="Foto do agente" hidden>
      <div><label class="btn">Escolher foto<input type="file" id="foto-in" accept="image/*" hidden></label>
      <button type="button" data-act="rmfoto">Remover</button></div></div>
      ${fld("basico.nome","Nome")}${fld("basico.pronomes","Pronomes")}</div>
    <div class="card c">${fld("boasVindas.emergencia","Contato de Emergência")}${fld("boasVindas.emergRel","Relacionamentos")}</div>
    <div class="card c">${fld("boasVindas.salario","Salário Anual")}</div>
  </div></div>`;

const BUILD = {ficha:secFicha, eq:secEq, hab:secHab, req:secReq, rel:secRel, med:secMed, bv:secBv};

/* ============ Renderização ============ */
function render() {
  $("#tabs").innerHTML = TABS.map(([id, nome]) => `<button type="button" data-tab="${id}" class="${id === tab ? "active" : ""}">${nome}</button>`).join("");
  // Barra de abas acima do conteúdo: define qual módulo aparece (o menu lateral faz o mesmo)
  $("#abas").innerHTML = TABS.map(([id, nome]) =>
    `<button type="button" role="tab" id="aba-${id}" data-tab="${id}" aria-selected="${id === tab}" aria-controls="tab-${id}" tabindex="${id === tab ? 0 : -1}" class="${id === tab ? "active" : ""}">${nome}</button>`).join("");
  $("#app").innerHTML = TABS.map(([id]) => `<section class="panel ${id === tab ? "show" : ""}" id="tab-${id}" role="tabpanel" aria-labelledby="aba-${id}">${id === "ficha" ? "" : polaroid("sm")}${BUILD[id]()}</section>`).join("");
  paint();
  const ativa = $("#aba-" + tab);
  if (ativa) {
    ativa.scrollIntoView({inline: "center", block: "nearest"});   // em telas estreitas a barra rola até a aba atual
    if (focarAba) { focarAba = false; ativa.focus(); }
  }
}
let focarAba = false;
// Setas, Home e End na barra de abas (padrão de teclado de abas)
document.addEventListener("keydown", e => {
  if (!e.target.closest || !e.target.closest("#abas")) return;
  const ids = TABS.map(([id]) => id), i = ids.indexOf(tab);
  const alvo = {ArrowRight: ids[(i + 1) % ids.length], ArrowLeft: ids[(i - 1 + ids.length) % ids.length], Home: ids[0], End: ids[ids.length - 1]}[e.key];
  if (!alvo) return;
  e.preventDefault(); focarAba = true; irPara(alvo);
});

function cargoPara(n) {
  if (!n) return "—";
  let c = CARGOS[0][1];
  for (const [ini, nome] of CARGOS) if (n >= ini) c = nome;
  return c;
}

/* O número 3 aparece sempre em vermelho (texto fixo e dinâmico). Campos editáveis só
   podem ter a cor trocada inteira, então ficam vermelhos quando o valor é exatamente 3. */
function pintarTres(raiz = document.body) {
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {acceptNode(n) {
    const p = n.parentElement;
    if (!p || p.closest("script,style,textarea,option,select,.tres,.ed")) return NodeFilter.FILTER_REJECT;
    return n.nodeValue.includes("3") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
  }});
  const alvo = [];
  while (w.nextNode()) alvo.push(w.currentNode);
  for (const n of alvo) {
    const frag = document.createDocumentFragment();
    n.nodeValue.split("3").forEach((parte, i) => { if (i) frag.append(tresSpan()); if (parte) frag.append(parte); });
    n.replaceWith(frag);
  }
}
const tresSpan = () => { const s = document.createElement("span"); s.className = "tres"; s.textContent = "3"; return s; };

/* ===== O 3 vermelho dentro dos campos editáveis =====
   CSS Custom Highlight: pinta só o dígito 3 nos nós de texto dos campos (::highlight(tres)),
   sem mexer no DOM. Cursor, seleção e desfazer continuam do próprio navegador. */
const ehEd = el => !!el && !!el.classList && el.classList.contains("ed");
function lerEd(el) {
  const t = (el.innerText || "").replace(/\r\n?/g, "\n");
  return t === "\n" ? "" : t;
}
function pintarCampos() {
  if (!window.CSS || !CSS.highlights || typeof Highlight === "undefined") return;
  const rs = [];
  $$(".ed").forEach(el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, t = n.nodeValue;
      for (let i = t.indexOf("3"); i >= 0; i = t.indexOf("3", i + 1)) { const r = new Range(); r.setStart(n, i); r.setEnd(n, i + 1); rs.push(r); }
    }
  });
  CSS.highlights.set("tres", new Highlight(...rs));
}
// Campo de número: só dígitos, dentro de min–max
function gravarNumero(t, v) {
  const min = Number(t.dataset.min) || 0, max = t.dataset.max !== "" ? Number(t.dataset.max) : 999, k = t.dataset.k;
  v = inteiro(v, min, max);
  t.textContent = String(v); setP(state, k, v);
  const m = k.match(/^garantias\.(\d+)\.max$/);
  if (m) { const g = state.garantias[+m[1]]; if (g.max > 0 && g.valor > g.max) g.valor = g.max; }
  paint(); salvar();
}
const textoNumero = t => lerEd(t).replace(/\D/g, "");

function paint() {
  $$("[data-k]").forEach(el => {
    const v = getP(state, el.dataset.k);
    if (el.classList.contains("seg") || el.classList.contains("track")) {
      $$("[data-i]", el).forEach(b => b.classList.toggle("on", +b.dataset.i <= (v || 0)));
    } else if (el.classList.contains("view")) {
      el.textContent = v || 0;
    } else if (el.type === "checkbox") {
      el.checked = !!v;
    } else if (ehEd(el)) {
      if (el !== document.activeElement) {
        const t = String(v ?? "");
        if (lerEd(el) !== t) el.textContent = t;
      }
      if (el.classList.contains("num")) el.setAttribute("aria-valuenow", String(v || 0));
    } else if (el !== document.activeElement) {
      el.value = v ?? "";
    }
  });
  const c = state.eq.competencia, r = state.eq.realidade, a = state.eq.anomalia;
  const set = (id, t) => { const e = $(id); if (e) e.textContent = t; };
  set("#pos-competencia", `${c}/30 · faixa aprox.: ${cargoPara(c)}`);
  set("#pos-realidade", `${r}/30`);
  set("#pos-anomalia", `${a}/30`);
  const rep = $("#reputacao-txt");
  if (rep) { rep.textContent = reputacaoPara(state.cont.demeritos, state.basico.desligado); rep.classList.toggle("desligado", !!state.basico.desligado); }
  state.garantias.forEach((g, i) => {   // triângulos além do máximo ficam apagados
    const caixa = $(`.seg[data-k="garantias.${i}.valor"]`); if (!caixa) return;
    $$("button", caixa).forEach((bt, j) => { const fora = g.max > 0 && j + 1 > g.max; bt.classList.toggle("fora", fora); bt.setAttribute("aria-disabled", String(fora)); });
  });
  const esg = !!state.txt.esgotado, fim = $("#gatilho-fim"), gat = $('.ed[data-k="txt.gatilho"]');
  if (fim && gat) {
    fim.hidden = !esg; gat.hidden = esg;
    $("s", fim).textContent = state.txt.gatilho;
    $(".contagem .seg") && $(".contagem .seg").classList.toggle("locked", esg);
  }
  // Realidades já esgotadas ficam inacessíveis no dropdown
  $$('select[data-k="arc.realidade"] option').forEach(o => { o.disabled = !!o.value && state.arc.bloqueadas.includes(o.value); });
  const rotulo = $("#contagem-label");
  if (rotulo) {
    const re = opcaoArc("realidade", state.arc.realidade || state.arc.anterior);
    rotulo.textContent = (re && re.contagem) || "Contagem";
  }
  const srcFoto = state.boasVindas.foto || FOTO_PADRAO, nomePol = state.basico.nome.trim();
  $$(".pol-img").forEach(im => { if (im.getAttribute("src") !== srcFoto) im.src = srcFoto; });
  $$(".pol-nome").forEach(n => { n.textContent = nomePol || "Insira seu nome"; n.classList.toggle("vazio", !nomePol); });
  const foto = $("#foto");
  if (foto) { foto.hidden = !state.boasVindas.foto; if (state.boasVindas.foto) foto.src = state.boasVindas.foto; }
  pintarTres();
  pintarCampos();
}

/* ============ Automação de Anomalia / Realidade / Competência ============ */
// Devolve {caminho: valor} com tudo que a opção escolhida preenche na ficha.
function alvosArc(tipo, id) {
  const o = opcaoArc(tipo, id), m = {};
  if (!o) return m;
  if (tipo === "anomalia") {
    (o.habilidades || []).slice(0, 3).forEach((h, i) => {
      ["nome","gatilho","qualidade","sucesso","falha","especial","p","pagina"].forEach(c => {
        if (h[c] !== undefined) m[`habilidades.${i}.${c}`] = h[c];
      });
      // respostas: texto simples ou {t: texto, n: código da caixa}
      (h.r || []).slice(0, 2).forEach((r, j) => {
        m[`habilidades.${i}.r.${j}.t`] = typeof r === "string" ? r : (r.t || "");
        m[`habilidades.${i}.r.${j}.n`] = typeof r === "string" ? "" : (r.n || "");
      });
    });
  } else if (tipo === "realidade") {
    m["txt.gatilho"] = o.gatilho || "";
    m["txt.alivio"] = o.alivio || "";
  } else if (tipo === "competencia") {
    m["txt.diretriz"] = o.diretriz || "";
    [0, 1, 2].forEach(j => { m[`txt.comp.${j}`] = (o.comportamentos || [])[j] || ""; });
    // Requisição Inicial: primeira linha da aba Requisições
    m["requisicoes.0.nome"] = (o.requisicao && o.requisicao.nome) || "";
    m["requisicoes.0.efeito"] = (o.requisicao && o.requisicao.efeito) || "";
  }
  return m;
}

// Troca o texto automático da opção antiga pelo da nova. Um campo só é substituído se
// estiver vazio ou ainda tiver o texto automático da opção antiga: o que o jogador
// escreveu por conta própria nunca é apagado.
function aplicarArc(tipo, antes, depois) {
  const velho = alvosArc(tipo, antes), novo_ = alvosArc(tipo, depois);
  for (const caminho of new Set([...Object.keys(velho), ...Object.keys(novo_)])) {
    const atual = getP(state, caminho) ?? "";
    if (atual === "" || atual === (velho[caminho] ?? "")) setP(state, caminho, novo_[caminho] ?? "");
  }
}

// Contagem de Realidade completa (4/4): o gatilho fica riscado com o aviso de troca, a contagem
// trava, e a Realidade atual sai do ARC e fica bloqueada. Tudo se desfaz ao escolher outra Realidade.
function completarContagem() {
  const id = state.arc.realidade;
  state.txt.esgotado = true;
  if (id) {
    if (!state.arc.bloqueadas.includes(id)) state.arc.bloqueadas.push(id);
    state.arc.anterior = id;   // os textos automáticos ainda são dela, para a troca saber o que substituir
    state.arc.realidade = "";
  }
}
// Nova missão: reinicia o que vale só por missão (hoje, as checkboxes dos Comportamentos)
function novaMissao() { state.txt.compOk = [false, false, false]; }

/* ============ Navegação entre abas (link interno: #hab, #rel, #req...) ============ */
function irPara(id) {
  if (abaValida(id) && location.hash.slice(1) !== id) location.hash = id;   // dispara "hashchange"
}
window.addEventListener("hashchange", () => {
  const id = location.hash.slice(1);
  if (abaValida(id) && id !== tab) { tab = id; render(); window.scrollTo(0, 0); }
});

/* ============ Caixa de confirmação no estilo do site ============ */
let dlgResolve = null, dlgFoco = null;
function confirmar(msg, {titulo = "Confirmação", ok = "Continuar", cancelar = "Cancelar", perigo = false, soOk = false} = {}) {
  return new Promise(res => {
    if (dlgResolve) dlgResolve(false);
    dlgResolve = res; dlgFoco = document.activeElement;
    $("#dlg-titulo").textContent = titulo;
    const m = $("#dlg-msg"); m.replaceChildren();
    String(msg).split("\n\n").forEach(par => { const p = document.createElement("p"); p.textContent = par; m.append(p); });
    pintarTres($("#dlg"));
    const bo = $("#dlg-ok"); bo.textContent = ok; bo.classList.toggle("perigo", perigo);
    $("#dlg-cancelar").textContent = cancelar; $("#dlg-cancelar").hidden = soOk;
    $("#dlg").hidden = false;
    (soOk ? bo : $("#dlg-cancelar")).focus();   // o botão seguro é o que recebe o foco
  });
}
function fecharDlg(r) {
  $("#dlg").hidden = true;
  const f = dlgResolve, foco = dlgFoco; dlgResolve = null; dlgFoco = null;
  if (foco && foco.isConnected && foco.focus) foco.focus();
  if (f) f(r);
}
document.addEventListener("click", e => {
  if (e.target.id === "dlg-ok") fecharDlg(true);
  else if (e.target.id === "dlg-cancelar" || e.target.id === "dlg") fecharDlg(false);
});
document.addEventListener("keydown", e => {
  if ($("#dlg").hidden) return;
  if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); fecharDlg(false); return; }
  if (e.key === "Tab") {   // o foco fica preso na caixa
    const bs = [$("#dlg-cancelar"), $("#dlg-ok")].filter(b => !b.hidden), i = bs.indexOf(document.activeElement);
    e.preventDefault(); bs[(i + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].focus();
  }
}, true);

/* ============ Eventos ============ */
// Campos numéricos editáveis: só dígitos; ao sair do campo vira inteiro dentro de min–max
document.addEventListener("focusout", e => { if (ehEd(e.target) && e.target.classList.contains("num")) gravarNumero(e.target, textoNumero(e.target)); });
document.addEventListener("beforeinput", e => {
  const t = e.target; if (!ehEd(t)) return;
  const num = t.classList.contains("num"), multi = t.classList.contains("multi");
  if (!multi && (e.inputType === "insertParagraph" || e.inputType === "insertLineBreak")) { e.preventDefault(); if (num) t.blur(); return; }
  if (num && e.inputType.startsWith("insert") && typeof e.data === "string" && /\D/.test(e.data)) {
    e.preventDefault();   // só dígitos: "1.5" vira 1; qualquer coisa com "-" é ignorada
    if (!e.data.includes("-")) { const d = e.data.split(/[.,]/)[0].replace(/\D/g, ""); if (d) document.execCommand("insertText", false, d); }
  }
});
document.addEventListener("paste", e => {
  const t = e.target; if (!ehEd(t)) return;
  const multi = t.classList.contains("multi"), num = t.classList.contains("num");
  if (multi && !num) return;   // texto simples já vem do próprio navegador
  e.preventDefault();
  let txt = (e.clipboardData || window.clipboardData).getData("text");
  txt = num ? txt.replace(/\D/g, "") : txt.replace(/\s*\n\s*/g, " ");
  document.execCommand("insertText", false, txt);
});
document.addEventListener("keydown", e => {
  const t = e.target;
  if (!ehEd(t) || !t.classList.contains("num")) return;
  if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); gravarNumero(t, (Number(textoNumero(t)) || 0) + (e.key === "ArrowUp" ? 1 : -1)); }
});
document.addEventListener("input", e => {
  const t = e.target, k = t.dataset && t.dataset.k;
  if (!k || t.type === "file" || t.classList.contains("comp-ok")) return;
  if (ehEd(t) && t.firstChild && t.textContent === "") t.replaceChildren();   // sobra de <br> impede o texto de exemplo
  const v = ehEd(t) ? (t.classList.contains("num") ? inteiro(textoNumero(t), Number(t.dataset.min) || 0, Number(t.dataset.max) || 999) : lerEd(t))
    : t.type === "checkbox" ? t.checked : t.value;
  const antes = getP(state, k);
  setP(state, k, v);
  if (k === "arc.realidade" && v && state.txt.esgotado) {
    // nova Realidade depois de esgotar a anterior: texto novo, contagem do zero e destravada
    state.txt.gatilho = "";
    aplicarArc("realidade", state.arc.anterior || antes, v);
    state.txt.esgotado = false; state.txt.contagem = 0; state.arc.anterior = "";
  } else if (k.startsWith("arc.")) aplicarArc(k.slice(4), antes, v);
  paint();
  salvar();
});

document.addEventListener("click", async e => {
  const tabBtn = e.target.closest("[data-tab]");
  if (tabBtn) { e.preventDefault(); irPara(tabBtn.dataset.tab); return; }

  const passo = e.target.closest("[data-act='step']");
  if (passo) {
    const campo = $(".ed.num", passo.closest(".numw"));
    gravarNumero(campo, (Number(textoNumero(campo)) || 0) + Number(passo.dataset.d)); return;
  }
  const rot = e.target.closest("label.fld");
  if (rot && !e.target.closest(".ed")) { const c = $(".ed", rot); if (c) c.focus(); }

  const box = e.target.closest("[data-i]");
  if (box) {
    const w = box.closest("[data-k]");
    if (w.dataset.k === "txt.contagem" && state.txt.esgotado) return;   // travada até escolher nova Realidade
    const gm = w.dataset.k.match(/^garantias\.(\d+)\.valor$/);
    if (gm) { const mx = state.garantias[+gm[1]].max; if (mx > 0 && +box.dataset.i > mx) return; }   // além do máximo: ignora
    const i = +box.dataset.i, cur = getP(state, w.dataset.k) || 0, novoV = cur === i ? i - 1 : i;
    if (w.dataset.k === "txt.contagem" && novoV === 4 && cur !== 4 &&
        !(await confirmar("Marcar o último quadrado da Contagem?\n\nA Realidade atual será esgotada: sai do ARC, fica bloqueada e a Contagem trava até você escolher uma nova Realidade.", {titulo: "Última marca da Contagem", ok: "Marcar", perigo: true}))) return;
    setP(state, w.dataset.k, novoV);
    if (w.dataset.k === "txt.contagem" && novoV === 4 && cur !== 4) completarContagem();
    paint(); salvar(); return;
  }

  const ok = e.target.closest(".comp-ok");
  if (ok) {
    e.preventDefault();   // quem marca é o botão +1; o estado decide o que aparece
    const i = +ok.dataset.idx, completo = state.txt.compOk.every(Boolean);
    if (state.txt.compOk[i]) {   // a checkbox só é marcada pelo botão +1; aqui só se desmarca
      const perde = completo ? "1 Mérito e o bônus de 3 Méritos" : "1 Mérito";
      if (await confirmar(`Desmarcar este comportamento?\n\nIsso desfaz o clique por engano e remove ${perde}.`, {titulo: "Desmarcar comportamento", ok: "Desmarcar", perigo: true})) {
        state.txt.compOk[i] = false;
        state.cont.meritos = Math.max(0, (Number(state.cont.meritos) || 0) - (completo ? 4 : 1));
        salvar();
      }
    }
    paint(); return;
  }
  if (e.target.closest("[data-act='pol-open']")) { cropSair(); $("#pol-modal").hidden = false; $("#pol-modal [data-act='pol-close']").focus(); return; }
  if (e.target.closest("[data-act='pol-close']") || e.target.id === "pol-modal") { cropSair(); $("#pol-modal").hidden = true; return; }
  if (e.target.closest("[data-act='pol-confirm']")) { if (crop.img) { state.boasVindas.foto = cropExportar(); paint(); salvar(); } cropSair(); $("#pol-modal").hidden = true; return; }

  const comp = e.target.closest("[data-act='comp']");
  if (comp) {
    const i = +comp.dataset.idx, antes = state.txt.compOk.every(Boolean);
    state.cont.meritos = (Number(state.cont.meritos) || 0) + 1;
    state.txt.compOk[i] = true;
    // os 3 comportamentos numa só missão: +3 Méritos adicionais (uma vez, ao fechar o trio)
    if (!antes && state.txt.compOk.every(Boolean)) state.cont.meritos += 3;
    paint(); salvar(); return;
  }

  const inc = e.target.closest("[data-act='inc']");
  if (inc) {
    const p = inc.dataset.path;
    setP(state, p, Math.max(0, (getP(state, p) || 0) + Number(inc.dataset.d)));
    paint(); salvar(); return;
  }

  const add = e.target.closest("[data-add]");
  if (add) { const l = add.dataset.add; state[l].push(F[l]()); render(); salvar(); return; }

  const del = e.target.closest("[data-del]");
  if (del) {
    const [l, i] = del.dataset.del.split(":");
    if (await confirmar("Remover este item?", {titulo: "Remover item", ok: "Remover", perigo: true})) { state[l].splice(+i, 1); render(); salvar(); }
    return;
  }

  if (e.target.closest("[data-act='rmfoto']")) { state.boasVindas.foto = ""; paint(); salvar(); }
});

// Foto: redimensiona para não estourar o LocalStorage
document.addEventListener("change", e => {
  if (e.target.id === "pol-in") { if (e.target.files[0]) cropAbrir(e.target.files[0]); e.target.value = ""; return; }
  if (e.target.id !== "foto-in" || !e.target.files[0]) return;
  const img = new Image(), url = URL.createObjectURL(e.target.files[0]);
  img.onload = () => {
    const max = 400, s = Math.min(1, max / Math.max(img.width, img.height));
    const cv = document.createElement("canvas");
    cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    state.boasVindas.foto = cv.toDataURL("image/jpeg", 0.8);
    URL.revokeObjectURL(url); paint(); salvar();
  };
  img.src = url;
  e.target.value = "";
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { $("#pol-modal").hidden = true; fecharMenu(); } });

/* ============ Enquadrar a foto (arrastar + zoom, quadrado como na polaroid) ============ */
const CROP = 300;                                   // lado do quadro, em px
const crop = {img: null, url: "", zoom: 1, x: 0, y: 0};
const cropEscala = () => (CROP / Math.min(crop.img.width, crop.img.height)) * crop.zoom;
function cropLimitar() {
  const dw = crop.img.width * cropEscala(), dh = crop.img.height * cropEscala();
  crop.x = Math.min(0, Math.max(CROP - dw, crop.x));
  crop.y = Math.min(0, Math.max(CROP - dh, crop.y));
}
function cropDesenhar() {
  const cv = $("#crop-cv"), ctx = cv.getContext("2d"), s = cropEscala();
  ctx.clearRect(0, 0, CROP, CROP);
  ctx.drawImage(crop.img, crop.x, crop.y, crop.img.width * s, crop.img.height * s);
}
function cropAbrir(arquivo) {
  const img = new Image(), url = URL.createObjectURL(arquivo);
  img.onload = () => {
    if (crop.url) URL.revokeObjectURL(crop.url);
    Object.assign(crop, {img, url, zoom: 1});
    $("#crop-zoom").value = 1;
    crop.x = (CROP - img.width * cropEscala()) / 2; crop.y = (CROP - img.height * cropEscala()) / 2;
    $("#pol-view").hidden = true; $("#pol-edit").hidden = false; $("#pol-confirm").hidden = false;
    cropDesenhar();
  };
  img.onerror = () => { URL.revokeObjectURL(url); alert("Não foi possível abrir essa imagem."); };
  img.src = url;
}
function cropZoom(z) {   // mantém o centro do quadro no mesmo ponto da imagem
  const antes = cropEscala(), cx = (CROP / 2 - crop.x) / antes, cy = (CROP / 2 - crop.y) / antes;
  crop.zoom = Math.min(3, Math.max(1, z));
  const s = cropEscala();
  crop.x = CROP / 2 - cx * s; crop.y = CROP / 2 - cy * s;
  cropLimitar(); $("#crop-zoom").value = crop.zoom; cropDesenhar();
}
function cropExportar() {
  const out = document.createElement("canvas"), r = 480 / CROP, s = cropEscala();
  out.width = out.height = 480;
  out.getContext("2d").drawImage(crop.img, crop.x * r, crop.y * r, crop.img.width * s * r, crop.img.height * s * r);
  return out.toDataURL("image/jpeg", 0.85);
}
function cropSair() {   // descarta a imagem escolhida e volta ao modo de visualização
  if (crop.url) URL.revokeObjectURL(crop.url);
  Object.assign(crop, {img: null, url: ""});
  $("#pol-view").hidden = false; $("#pol-edit").hidden = true; $("#pol-confirm").hidden = true;
}
{
  const cv = $("#crop-cv"); let arrasto = null;
  cv.addEventListener("pointerdown", e => { if (!crop.img) return; cv.setPointerCapture(e.pointerId); arrasto = {px: e.clientX, py: e.clientY, x: crop.x, y: crop.y}; });
  cv.addEventListener("pointermove", e => {
    if (!arrasto) return;
    const k = CROP / cv.getBoundingClientRect().width;
    crop.x = arrasto.x + (e.clientX - arrasto.px) * k; crop.y = arrasto.y + (e.clientY - arrasto.py) * k;
    cropLimitar(); cropDesenhar();
  });
  const solta = () => { arrasto = null; };
  cv.addEventListener("pointerup", solta); cv.addEventListener("pointercancel", solta);
  cv.addEventListener("wheel", e => { if (!crop.img) return; e.preventDefault(); cropZoom(crop.zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08)); }, {passive: false});
  $("#crop-zoom").addEventListener("input", e => { if (crop.img) cropZoom(Number(e.target.value)); });
}

/* ============ Menu lateral ============ */
const menu = $("#menu"), menuBtn = $("#menu-toggle"), menuPainel = $("#menu-painel");
function abrirMenu() {
  menu.classList.add("aberto"); menuPainel.inert = false; $("#menu-fundo").hidden = false;
  menuBtn.setAttribute("aria-expanded", "true"); menuBtn.title = "Fechar menu";
  const ativa = $("#tabs .active") || $("#tabs button"); if (ativa) ativa.focus();
}
function fecharMenu() {
  if (!menu.classList.contains("aberto")) return;
  menu.classList.remove("aberto"); menuPainel.inert = true; $("#menu-fundo").hidden = true;
  menuBtn.setAttribute("aria-expanded", "false"); menuBtn.title = "Abrir menu"; menuBtn.focus();
}
menu.addEventListener("click", e => {
  if (!menu.classList.contains("aberto")) abrirMenu();                    // clicar em qualquer ponto da barra recolhida abre
  else if (e.target.closest("#menu-toggle")) fecharMenu();               // clicar no logo/nome fecha
  else if (e.target.closest("#tabs [data-tab]")) fecharMenu();           // escolher um módulo fecha
  else if (e.target.closest(".menu-grupo button")) fecharMenu();         // executar uma ação fecha (para ver o resultado)
});
document.addEventListener("change", e => { if (e.target.id === "file-import") fecharMenu(); });   // Importar: fecha depois de escolher o arquivo
$("#menu-fundo").addEventListener("click", fecharMenu);

/* ============ Barra superior (ações) ============ */
$("#btn-export").addEventListener("click", () => {
  const nome = (state.basico.nome || "personagem").trim().replace(/[^\w\-]+/g, "_") || "personagem";
  const blob = new Blob([JSON.stringify(state, null, 2)], {type: "application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = nome + ".json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

$("#file-import").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = async () => {
    try {
      const d = JSON.parse(rd.result);
      if (!d || typeof d !== "object" || Array.isArray(d)) throw new Error("formato");
      if (!(await confirmar("Importar esta ficha vai substituir a ficha atual. Continuar?", {titulo: "Importar ficha", ok: "Importar", perigo: true}))) return;
      const proximo = normalizar(d), anterior = state;
      state = proximo;
      try { render(); salvar(); } catch (e2) { state = anterior; render(); throw e2; }   // falhou: volta à ficha anterior
    } catch (err) { confirmar("Arquivo inválido: não parece uma ficha em JSON.", {titulo: "Importar ficha", ok: "Entendi", soOk: true}); }
  };
  rd.readAsText(f);
  e.target.value = "";
});

$("#btn-print").addEventListener("click", () => window.print());
$("#btn-mission").addEventListener("click", () => { novaMissao(); paint(); salvar(); });

$("#btn-new").addEventListener("click", async () => {
  if (await confirmar("Isso apaga a ficha atual. Exporte o JSON antes se quiser guardá-la. Continuar?", {titulo: "Nova ficha", ok: "Apagar e começar", perigo: true})) {
    state = novo(); render(); salvar();
  }
});

render();
})();
