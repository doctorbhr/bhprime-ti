import { useState } from "react";
import {
  EMAIL, LINKEDIN, PRECOS_CONFERIDOS_EM, PRODUTOS, SERVICOS,
  recomendar, waLink,
  type Categoria, type Orcamento, type Produto, type Uso
} from "./data.js";

const ext = { target: "_blank", rel: "noopener" };

function WhatsButton({ mensagem, children, className = "" }: { mensagem: string; children: any; className?: string }) {
  return <a className={`btn btn-wa ${className}`} href={waLink(mensagem)} {...ext}>{children}</a>;
}

function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#">BH <span>PRIME</span></a>
        <nav>
          <a href="#servicos">Serviços</a>
          <a href="#ajuda" className="hide-m">Qual comprar?</a>
          <a href="#vitrine">Vitrine</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <span className="tag">Goiânia e Aparecida de Goiânia</span>
        <h1>Suporte de TI que resolve, e <em>consultoria</em> pra você não comprar errado.</h1>
        <p>Formatação, upgrade de SSD e memória, Wi-Fi, manutenção e suporte para MEIs e pequenas empresas. E antes de comprar notebook ou peça, me chama: eu te digo o que vale a pena.</p>
        <div className="ctas">
          <WhatsButton mensagem="Olá! Vim pelo site da BH PRIME e preciso de suporte de TI.">Chamar no WhatsApp</WhatsButton>
          <a className="btn btn-ghost" href="#ajuda">Me ajuda a escolher um notebook</a>
        </div>
        <div className="proof">
          <span><b>Tecnólogo</b> com formação em TI e Análise de Sistemas</span>
          <span><b>Atendimento</b> presencial e remoto</span>
          <span><b>Orçamento</b> sem compromisso</span>
          <a href={LINKEDIN} {...ext} className="linkedin">Ver meu LinkedIn →</a>
        </div>
      </div>
    </section>
  );
}

function Servicos() {
  return (
    <section id="servicos">
      <div className="wrap">
        <h2>Serviços</h2>
        <p className="sub">Clique no serviço e me mande a mensagem pronta no WhatsApp.</p>
        <div className="grid services">
          {SERVICOS.map(s => (
            <div className="card" key={s.titulo}>
              <div className="ico">{s.icone}</div>
              <h3>{s.titulo}</h3>
              <p>{s.descricao}</p>
              <a className="more" href={waLink(s.mensagem)} {...ext}>Pedir orçamento →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CardProduto({ p }: { p: Produto }) {
  return (
    <article className="prod">
      <div className="img"><img src={p.imagem} alt={p.titulo} loading="lazy" /></div>
      <div className="body">
        <span className="cat">{p.categoria}</span>
        <h3>{p.titulo}</h3>
        <span className="badge">{p.selo}</span>
        <p className="why">{p.porque}</p>
        <div className="price">R$ {p.preco} <small>no Mercado Livre</small></div>
        <div className="actions">
          <a className="buy" href={p.link} target="_blank" rel="noopener sponsored">Ver oferta</a>
          <a className="ask" href={waLink(`Olá! Vi no site da BH PRIME o produto: ${p.titulo}. Serve pra mim?`)} {...ext}>Tirar dúvida</a>
        </div>
      </div>
    </article>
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
    <section id="ajuda">
      <div className="wrap">
        <div className="helper">
          <h2>Qual notebook é pra você?</h2>
          <p className="sub" style={{ marginBottom: 6 }}>Responda 2 perguntas e veja minha recomendação.</p>
          <label>Pra que você vai usar?</label>
          <Chips<Uso> valor={uso} onChange={setUso} opcoes={[["basico", "Estudo, trabalho e internet"], ["jogos", "Jogos e programas pesados"]]} />
          <label>Quanto quer gastar?</label>
          <Chips<Orcamento> valor={orc} onChange={setOrc} opcoes={[["ate3", "Até R$ 3 mil"], ["ate6", "Até R$ 6 mil"], ["mais", "Mais de R$ 6 mil"]]} />
          {rec && (
            <div id="rec">
              <p style={{ marginBottom: 14 }}><b>Minha recomendação:</b> {rec.mensagem}</p>
              <div className="grid products">
                {rec.ids.map(id => PRODUTOS.find(p => p.id === id)).filter((p): p is Produto => !!p).map(p => <CardProduto key={p.id} p={p} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Vitrine() {
  const categorias: ("Todos" | Categoria)[] = ["Todos", ...Array.from(new Set(PRODUTOS.map(p => p.categoria)))];
  const [atual, setAtual] = useState<"Todos" | Categoria>("Todos");
  const lista = PRODUTOS.filter(p => atual === "Todos" || p.categoria === atual);
  return (
    <section id="vitrine">
      <div className="wrap">
        <h2>Vitrine BH PRIME</h2>
        <p className="sub">Produtos de tecnologia que eu recomendo e que estão entre os mais vendidos no Mercado Livre.</p>
        <div className="filters">
          {categorias.map(c => (
            <button key={c} className={`chip ${c === atual ? "on" : ""}`} onClick={() => setAtual(c)}>{c}</button>
          ))}
        </div>
        <div className="grid products">
          {lista.map(p => <CardProduto key={p.id} p={p} />)}
        </div>
        <p className="note">Preços conferidos em {PRECOS_CONFERIDOS_EM} e podem mudar no site da loja. Os botões "Ver oferta" são links de afiliado: se você comprar por eles, eu recebo uma comissão e você não paga nada a mais. Isso ajuda a manter as dicas gratuitas.</p>
      </div>
    </section>
  );
}

function Instalacao() {
  return (
    <section>
      <div className="wrap">
        <div className="cta-final">
          <h2>Comprou peça nova? Eu instalo.</h2>
          <p>SSD, memória, roteador ou notebook novo: eu faço a instalação, a migração dos seus arquivos e deixo tudo configurado.</p>
          <WhatsButton mensagem="Olá! Comprei uma peça/notebook e quero a instalação e configuração.">Agendar instalação</WhatsButton>
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicos />
        <Quiz />
        <Vitrine />
        <Instalacao />
      </main>
      <footer>
        <div className="wrap">
          BH PRIME · Suporte e Consultoria de TI · Goiânia e Aparecida de Goiânia (GO) · {EMAIL} · <a href={LINKEDIN} {...ext}>LinkedIn</a>
          <br />Site feito em React + TypeScript.
        </div>
      </footer>
      <WhatsButton mensagem="Olá! Vim pelo site da BH PRIME." className="float-wa">WhatsApp</WhatsButton>
    </>
  );
}
