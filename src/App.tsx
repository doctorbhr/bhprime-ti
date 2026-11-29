import { useState } from "react";
import {
  EMAIL, LINKEDIN, PRECOS_CONFERIDOS_EM, PRODUTOS, SERVICOS,
  recomendar, waLink,
  type Categoria, type Orcamento, type Produto, type Uso
} from "./data.js";

const ext = { target: "_blank", rel: "noopener" };
type Filtro = "Todos" | Categoria;
type Ordem = "relevancia" | "menor" | "maior";

const CATEGORIAS: Filtro[] = ["Todos", ...Array.from(new Set(PRODUTOS.map(p => p.categoria)))];
const precoNumero = (p: Produto): number => Number(p.preco.replace(/\./g, "").replace(",", "."));
const normalizar = (s: string): string => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const maisVendido = (p: Produto): boolean => /MAIS VENDIDO|mil vendidos/i.test(p.selo);

function irPara(id: string) {
  if (typeof document !== "undefined") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Topo({ busca, setBusca, filtro, setFiltro }: {
  busca: string; setBusca: (v: string) => void; filtro: Filtro; setFiltro: (f: Filtro) => void;
}) {
  return (
    <header className="top">
      <div className="wrap bar">
        <a className="brand" href="#">BH <span>PRIME</span></a>
        <form className="search" role="search" onSubmit={(e: any) => { e.preventDefault(); irPara("loja"); }}>
          <input
            type="search" placeholder="Buscar notebook, SSD, headset, roteador..." aria-label="Buscar produtos"
            value={busca} onChange={(e: any) => { setBusca(e.target.value); setFiltro("Todos"); }}
          />
          <button type="submit">Buscar</button>
        </form>
        <a className="wa" href={waLink("Olá! Vim pela loja BH PRIME.")} {...ext}>WhatsApp</a>
      </div>
      <nav className="cats" aria-label="Categorias">
        <div className="wrap">
          {CATEGORIAS.map(c => (
            <button key={c} className={filtro === c && !busca ? "on" : ""} onClick={() => { setFiltro(c); setBusca(""); irPara("loja"); }}>{c}</button>
          ))}
          <a href="#ajuda">Qual comprar?</a>
          <a href="#servicos">Serviços de TI</a>
        </div>
      </nav>
    </header>
  );
}

function Banner() {
  return (
    <section className="banner">
      <div>
        <h1>Tecnologia com indicação de <em>quem entende</em>.</h1>
        <p>Notebooks, upgrades, periféricos e rede escolhidos por um técnico de TI de Goiânia. Você compra direto no Mercado Livre, com a garantia e a entrega deles.</p>
      </div>
      <div className="perks">
        <div className="perk"><b>Compra segura</b>Pagamento e entrega pelo Mercado Livre</div>
        <div className="perk"><b>Dúvida antes de comprar?</b>Me chama no WhatsApp que eu te digo se serve</div>
        <div className="perk"><b>Instalação em Goiânia e Aparecida</b>Eu instalo e configuro o que você comprar</div>
      </div>
    </section>
  );
}

function CardProduto({ p }: { p: Produto }) {
  const [inteiro, centavos] = p.preco.split(",");
  return (
    <article className="prod">
      <div className="img">
        {/MAIS VENDIDO/i.test(p.selo) && <span className="tag">MAIS VENDIDO</span>}
        <img src={p.imagem} alt={p.titulo} loading="lazy" />
      </div>
      <div className="body">
        <h3>{p.titulo}</h3>
        <span className="sold">{p.selo.replace(/MAIS VENDIDO · /i, "")}</span>
        <div className="price"><sup>R$</sup>{inteiro}{centavos ? <sup>,{centavos}</sup> : null}</div>
        <p className="why">{p.porque}</p>
        <div className="actions">
          <a className="buy" href={p.link} target="_blank" rel="noopener sponsored">Ver oferta</a>
          <a className="ask" href={waLink(`Olá! Vi na loja BH PRIME o produto: ${p.titulo}. Serve pra mim?`)} {...ext}>Tirar dúvida no WhatsApp</a>
        </div>
      </div>
    </article>
  );
}

function MaisVendidos() {
  const lista = PRODUTOS.filter(maisVendido);
  return (
    <section>
      <div className="sec-title"><h2>Mais vendidos</h2><small>Campeões de venda no Mercado Livre</small></div>
      <div className="strip">{lista.map(p => <CardProduto key={p.id} p={p} />)}</div>
    </section>
  );
}

function Loja({ busca, filtro, setFiltro }: { busca: string; filtro: Filtro; setFiltro: (f: Filtro) => void }) {
  const [ordem, setOrdem] = useState<Ordem>("relevancia");
  const termo = normalizar(busca.trim());
  let lista = PRODUTOS.filter(p =>
    (filtro === "Todos" || p.categoria === filtro) &&
    (!termo || normalizar(`${p.titulo} ${p.categoria}`).includes(termo))
  );
  if (ordem !== "relevancia") {
    lista = [...lista].sort((a, b) => ordem === "menor" ? precoNumero(a) - precoNumero(b) : precoNumero(b) - precoNumero(a));
  }
  const titulo = busca ? `Resultados para "${busca}"` : filtro === "Todos" ? "Todos os produtos" : filtro;
  return (
    <section id="loja">
      <div className="sec-title"><h2>{titulo}</h2></div>
      <div className="toolbar">
        <div className="row" style={{ marginTop: 0 }}>
          {CATEGORIAS.map(c => (
            <button key={c} className={`chip ${filtro === c ? "on" : ""}`} onClick={() => setFiltro(c)}>{c}</button>
          ))}
        </div>
        <div>
          <span className="count">{lista.length} {lista.length === 1 ? "produto" : "produtos"} · </span>
          <select aria-label="Ordenar" value={ordem} onChange={(e: any) => setOrdem(e.target.value as Ordem)}>
            <option value="relevancia">Mais relevantes</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </select>
        </div>
      </div>
      {lista.length > 0 ? (
        <div className="grid">{lista.map(p => <CardProduto key={p.id} p={p} />)}</div>
      ) : (
        <div className="empty">
          Não achei "{busca}" na loja ainda.{" "}
          <a className="ask" href={waLink(`Olá! Estou procurando: ${busca}. Pode me indicar um bom?`)} {...ext}>Me pede no WhatsApp que eu indico um bom</a>
        </div>
      )}
      <p className="disclaimer">Preços conferidos em {PRECOS_CONFERIDOS_EM} e podem mudar no Mercado Livre. Os botões "Ver oferta" são links de afiliado: se você comprar por eles, eu recebo uma comissão e você não paga nada a mais.</p>
    </section>
  );
}

function Chips<T extends string>({ opcoes, valor, onChange }: { opcoes: [T, string][]; valor: T | null; onChange: (v: T) => void }) {
  return (
    <div className="row">
      {opcoes.map(([v, rotulo]) => (
        <button key={v} className={`chip ${valor === v ? "on" : ""}`} onClick={() => onChange(v)}>{rotulo}</button>
      ))}
    </div>
  );
}

function Quiz() {
  const [uso, setUso] = useState<Uso | null>(null);
  const [orc, setOrc] = useState<Orcamento | null>(null);
  const rec = uso && orc ? recomendar(uso, orc) : null;
  return (
    <section id="ajuda" className="helper">
      <h2>Não sabe qual notebook comprar?</h2>
      <p className="sub">Responda 2 perguntas e veja minha recomendação.</p>
      <label>Pra que você vai usar?</label>
      <Chips<Uso> valor={uso} onChange={setUso} opcoes={[["basico", "Estudo, trabalho e internet"], ["jogos", "Jogos e programas pesados"]]} />
      <label>Quanto quer gastar?</label>
      <Chips<Orcamento> valor={orc} onChange={setOrc} opcoes={[["ate3", "Até R$ 3 mil"], ["ate6", "Até R$ 6 mil"], ["mais", "Mais de R$ 6 mil"]]} />
      {rec && (
        <div id="rec">
          <p><b>Minha recomendação:</b> {rec.mensagem}</p>
          <div className="grid">
            {rec.ids.map(id => PRODUTOS.find(p => p.id === id)).filter((p): p is Produto => !!p).map(p => <CardProduto key={p.id} p={p} />)}
          </div>
        </div>
      )}
    </section>
  );
}

function Servicos() {
  return (
    <section id="servicos">
      <div className="sec-title"><h2>Serviços de TI em Goiânia e Aparecida</h2><small>Presencial e remoto</small></div>
      <div className="services">
        {SERVICOS.map(s => (
          <div className="svc" key={s.titulo}>
            <div className="ico">{s.icone}</div>
            <div>
              <h3>{s.titulo}</h3>
              <p>{s.descricao}</p>
              <a href={waLink(s.mensagem)} {...ext}>Pedir orçamento →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function App() {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("Todos");
  return (
    <>
      <Topo busca={busca} setBusca={setBusca} filtro={filtro} setFiltro={setFiltro} />
      <main className="wrap">
        <Banner />
        <MaisVendidos />
        <Loja busca={busca} filtro={filtro} setFiltro={setFiltro} />
        <Quiz />
        <Servicos />
        <section className="install">
          <div>
            <h2>Comprou? Eu instalo.</h2>
            <p>SSD, memória, roteador ou notebook novo: eu instalo, migro seus arquivos e deixo tudo configurado em Goiânia e Aparecida de Goiânia.</p>
          </div>
          <a className="btn-wa" href={waLink("Olá! Comprei uma peça/notebook e quero a instalação e configuração.")} {...ext}>Agendar instalação</a>
        </section>
      </main>
      <footer>
        <div className="wrap">
          BH PRIME · Loja de tecnologia e suporte de TI · Goiânia e Aparecida de Goiânia (GO) · {EMAIL} · <a href={LINKEDIN} {...ext}>LinkedIn</a>
          <br />Feito em React + TypeScript.
        </div>
      </footer>
      <a className="btn-wa float-wa" href={waLink("Olá! Vim pela loja BH PRIME.")} {...ext}>WhatsApp</a>
    </>
  );
}
