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
const desconto = (p: Produto): number =>
  p.precoAntigo ? Math.round((1 - precoNumero(p) / Number(p.precoAntigo.replace(/\./g, "").replace(",", "."))) * 100) : 0;
type Faixa = "todas" | "ate200" | "200a1000" | "mais1000";
const FAIXAS: [Faixa, string][] = [["todas", "Qualquer preço"], ["ate200", "Até R$ 200"], ["200a1000", "R$ 200 a R$ 1.000"], ["mais1000", "Mais de R$ 1.000"]];
const naFaixa = (p: Produto, f: Faixa): boolean => {
  const v = precoNumero(p);
  return f === "todas" || (f === "ate200" && v <= 200) || (f === "200a1000" && v > 200 && v <= 1000) || (f === "mais1000" && v > 1000);
};

function irPara(id: string) {
  if (typeof document !== "undefined") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Topo({ busca, setBusca, filtro, setFiltro }: {
  busca: string; setBusca: (v: string) => void; filtro: Filtro; setFiltro: (f: Filtro) => void;
}) {
  return (
    <header className="top">
      <div className="wrap bar">
        <a className="brand" href="#" aria-label="Ultra Gamer Place - início">
          <span className="logo-cart"><IconeCarrinho /></span>
          <span className="logo-text">Ultra Gamer <span>Place</span></span>
        </a>
        <form className="search" role="search" onSubmit={(e: any) => { e.preventDefault(); irPara("loja"); }}>
          <input
            type="search" placeholder="Buscar notebook, SSD, headset, roteador..." aria-label="Buscar produtos"
            value={busca} onChange={(e: any) => { setBusca(e.target.value); setFiltro("Todos"); }}
          />
          <button type="submit">Buscar</button>
        </form>
        <a className="wa" href={waLink("Olá! Vim pela loja Ultra Gamer Place.")} {...ext}>Fale conosco</a>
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
        <div className="perk"><b>Dúvida antes de comprar?</b>Fale com o vendedor e eu te digo se serve</div>
        <div className="perk"><b>Instalação em Goiânia e Aparecida</b>Eu instalo e configuro o que você comprar</div>
      </div>
    </section>
  );
}

function Estrelas({ nota }: { nota: number }) {
  const cheias = Math.round(nota);
  return <span className="stars" aria-label={`Nota ${nota} de 5`}>{"★".repeat(cheias)}{"☆".repeat(5 - cheias)}</span>;
}

function IconeCarrinho() {
  // Carrinho de supermercado com cesto em grade ("telinha")
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1.8 3.2h2.7l2.6 11.3h11.1l2.4-8.6H5.6" strokeWidth="2" />
      <path d="M6.4 9.1h14.2M7.1 12h12.7" />
      <path d="M9.6 5.9l.6 8.6M13.1 5.9v8.6M16.6 5.9l-.6 8.6" />
      <path d="M7.1 14.5l-.8 2.6h13" strokeWidth="2" />
      <circle cx="8.4" cy="20" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="17.4" cy="20" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CardProduto({ p }: { p: Produto }) {
  const [inteiro, centavos] = p.preco.split(",");
  const off = desconto(p);
  const vendidos = p.selo.replace(/MAIS VENDIDO · /i, "").replace(/Nota [\d.]+ · /, "");
  return (
    <article className="prod">
      <a className="img" href={p.link} target="_blank" rel="noopener sponsored">
        {/MAIS VENDIDO/i.test(p.selo) && <span className="tag">MAIS VENDIDO</span>}
        <img src={p.imagem} alt={p.titulo} loading="lazy" />
      </a>
      <div className="body">
        <h3><a href={p.link} target="_blank" rel="noopener sponsored">{p.titulo}</a></h3>
        <div className="sold">
          {p.nota ? <><b>{p.nota.toFixed(1)}</b> <Estrelas nota={p.nota} /> </> : null}
          <span>{vendidos}</span>
        </div>
        {p.precoAntigo && <s className="old">R$ {p.precoAntigo}</s>}
        <div className="price">
          <span><sup>R$</sup>{inteiro}{centavos ? <sup>{centavos}</sup> : null}</span>
          {off > 0 && <span className="off">{off}% OFF</span>}
        </div>
        {p.parcelas && <div className="inst">em {p.parcelas}</div>}
        {p.freteGratis && <div className="ship">Frete grátis</div>}
        <p className="why"><b>Dica do técnico:</b> {p.porque}</p>
        <div className="actions">
          <a className="buy" href={p.link} target="_blank" rel="noopener sponsored"><IconeCarrinho /> Ver no Mercado Livre</a>
          <a className="ask" href={waLink(`Olá! Vi na loja Ultra Gamer Place o produto: ${p.titulo}. Serve pra mim?`)} {...ext}>Falar com o vendedor</a>
        </div>
      </div>
    </article>
  );
}

function Faixas() {
  const ofertas = [...PRODUTOS].filter(p => desconto(p) > 0).sort((a, b) => desconto(b) - desconto(a));
  const vendidos = PRODUTOS.filter(maisVendido);
  return (
    <>
      <section>
        <div className="sec-title"><h2>Ofertas do dia</h2><small>Maiores descontos da loja</small></div>
        <div className="strip">{ofertas.map(p => <CardProduto key={p.id} p={p} />)}</div>
      </section>
      <section>
        <div className="sec-title"><h2>Mais vendidos</h2><small>Campeões de venda no Mercado Livre</small></div>
        <div className="strip">{vendidos.map(p => <CardProduto key={p.id} p={p} />)}</div>
      </section>
    </>
  );
}

function Loja({ busca, filtro, setFiltro }: { busca: string; filtro: Filtro; setFiltro: (f: Filtro) => void }) {
  const [ordem, setOrdem] = useState<Ordem>("relevancia");
  const [faixa, setFaixa] = useState<Faixa>("todas");
  const [soDesconto, setSoDesconto] = useState(false);
  const [soFrete, setSoFrete] = useState(false);
  const termo = normalizar(busca.trim());
  let lista = PRODUTOS.filter(p =>
    (filtro === "Todos" || p.categoria === filtro) &&
    (!termo || normalizar(`${p.titulo} ${p.categoria}`).includes(termo)) &&
    naFaixa(p, faixa) && (!soDesconto || desconto(p) > 0) && (!soFrete || !!p.freteGratis)
  );
  if (ordem !== "relevancia") {
    lista = [...lista].sort((a, b) => ordem === "menor" ? precoNumero(a) - precoNumero(b) : precoNumero(b) - precoNumero(a));
  }
  const titulo = busca ? busca : filtro === "Todos" ? "Tecnologia" : filtro;
  const qtd = (c: Filtro) => PRODUTOS.filter(p => c === "Todos" || p.categoria === c).length;
  return (
    <section id="loja" className="listing">
      <aside className="filters">
        <p className="crumb">Tecnologia{filtro !== "Todos" ? ` › ${filtro}` : ""}</p>
        <h2>{titulo}</h2>
        <p className="count">{lista.length} {lista.length === 1 ? "resultado" : "resultados"}</p>
        <div className="toggles">
          <label className="toggle"><input type="checkbox" checked={soFrete} onChange={(e: any) => setSoFrete(e.target.checked)} /> <span>Frete grátis</span></label>
          <label className="toggle"><input type="checkbox" checked={soDesconto} onChange={(e: any) => setSoDesconto(e.target.checked)} /> <span>Com desconto</span></label>
        </div>
        <h4>Categorias</h4>
        <ul>
          {CATEGORIAS.map(c => (
            <li key={c}><button className={filtro === c ? "on" : ""} onClick={() => setFiltro(c)}>{c === "Todos" ? "Todas" : c} <small>({qtd(c)})</small></button></li>
          ))}
        </ul>
        <h4>Preço</h4>
        <ul>
          {FAIXAS.map(([f, rotulo]) => (
            <li key={f}><button className={faixa === f ? "on" : ""} onClick={() => setFaixa(f)}>{rotulo}</button></li>
          ))}
        </ul>
      </aside>
      <div className="results">
        <div className="toolbar">
          <span className="count">{lista.length} {lista.length === 1 ? "resultado" : "resultados"}</span>
          <label>Ordenar por{" "}
            <select value={ordem} onChange={(e: any) => setOrdem(e.target.value as Ordem)}>
              <option value="relevancia">Mais relevantes</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </label>
        </div>
        {lista.length > 0 ? (
          <div className="grid">{lista.map(p => <CardProduto key={p.id} p={p} />)}</div>
        ) : (
          <div className="empty">
            Não achei "{busca || filtro}" com esses filtros.{" "}
            <a className="ask" href={waLink(`Olá! Estou procurando: ${busca || filtro}. Pode me indicar um bom?`)} {...ext}>Fale com o vendedor que eu indico um bom</a>
          </div>
        )}
        <p className="disclaimer">Preços conferidos em {PRECOS_CONFERIDOS_EM} e podem mudar no Mercado Livre. A compra, o pagamento e a entrega são feitos pelo Mercado Livre. A Ultra Gamer Place não é o Mercado Livre: os botões levam a links de afiliado, e se você comprar por eles eu recebo uma comissão sem custo extra pra você.</p>
      </div>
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
        <Faixas />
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
          Ultra Gamer Place · Loja de tecnologia e suporte de TI · Goiânia e Aparecida de Goiânia (GO) · {EMAIL} · <a href={LINKEDIN} {...ext}>LinkedIn</a>
          <br />Feito em React + TypeScript.
        </div>
      </footer>
      <a className="btn-wa float-wa" href={waLink("Olá! Vim pela loja Ultra Gamer Place.")} {...ext}>Fale conosco</a>
    </>
  );
}
