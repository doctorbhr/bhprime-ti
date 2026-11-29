import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { EMAIL, LINKEDIN, PRECOS_CONFERIDOS_EM, PRODUTOS, SERVICOS, recomendar, waLink } from "./data.js";
const ext = { target: "_blank", rel: "noopener" };
function WhatsButton({ mensagem, children, className = "" }) {
    return _jsx("a", { className: `btn btn-wa ${className}`, href: waLink(mensagem), ...ext, children: children });
}
function Header() {
    return (_jsx("header", { className: "top", children: _jsxs("div", { className: "wrap", children: [_jsxs("a", { className: "brand", href: "#", children: ["BH ", _jsx("span", { children: "PRIME" })] }), _jsxs("nav", { children: [_jsx("a", { href: "#servicos", children: "Servi\u00E7os" }), _jsx("a", { href: "#ajuda", className: "hide-m", children: "Qual comprar?" }), _jsx("a", { href: "#vitrine", children: "Vitrine" })] })] }) }));
}
function Hero() {
    return (_jsx("section", { className: "hero", children: _jsxs("div", { className: "wrap", children: [_jsx("span", { className: "tag", children: "Goi\u00E2nia e Aparecida de Goi\u00E2nia" }), _jsxs("h1", { children: ["Suporte de TI que resolve, e ", _jsx("em", { children: "consultoria" }), " pra voc\u00EA n\u00E3o comprar errado."] }), _jsx("p", { children: "Formata\u00E7\u00E3o, upgrade de SSD e mem\u00F3ria, Wi-Fi, manuten\u00E7\u00E3o e suporte para MEIs e pequenas empresas. E antes de comprar notebook ou pe\u00E7a, me chama: eu te digo o que vale a pena." }), _jsxs("div", { className: "ctas", children: [_jsx(WhatsButton, { mensagem: "Ol\u00E1! Vim pelo site da BH PRIME e preciso de suporte de TI.", children: "Chamar no WhatsApp" }), _jsx("a", { className: "btn btn-ghost", href: "#ajuda", children: "Me ajuda a escolher um notebook" })] }), _jsxs("div", { className: "proof", children: [_jsxs("span", { children: [_jsx("b", { children: "Tecn\u00F3logo" }), " com forma\u00E7\u00E3o em TI e An\u00E1lise de Sistemas"] }), _jsxs("span", { children: [_jsx("b", { children: "Atendimento" }), " presencial e remoto"] }), _jsxs("span", { children: [_jsx("b", { children: "Or\u00E7amento" }), " sem compromisso"] }), _jsx("a", { href: LINKEDIN, ...ext, className: "linkedin", children: "Ver meu LinkedIn \u2192" })] })] }) }));
}
function Servicos() {
    return (_jsx("section", { id: "servicos", children: _jsxs("div", { className: "wrap", children: [_jsx("h2", { children: "Servi\u00E7os" }), _jsx("p", { className: "sub", children: "Clique no servi\u00E7o e me mande a mensagem pronta no WhatsApp." }), _jsx("div", { className: "grid services", children: SERVICOS.map(s => (_jsxs("div", { className: "card", children: [_jsx("div", { className: "ico", children: s.icone }), _jsx("h3", { children: s.titulo }), _jsx("p", { children: s.descricao }), _jsx("a", { className: "more", href: waLink(s.mensagem), ...ext, children: "Pedir or\u00E7amento \u2192" })] }, s.titulo))) })] }) }));
}
function CardProduto({ p }) {
    return (_jsxs("article", { className: "prod", children: [_jsx("div", { className: "img", children: _jsx("img", { src: p.imagem, alt: p.titulo, loading: "lazy" }) }), _jsxs("div", { className: "body", children: [_jsx("span", { className: "cat", children: p.categoria }), _jsx("h3", { children: p.titulo }), _jsx("span", { className: "badge", children: p.selo }), _jsx("p", { className: "why", children: p.porque }), _jsxs("div", { className: "price", children: ["R$ ", p.preco, " ", _jsx("small", { children: "no Mercado Livre" })] }), _jsxs("div", { className: "actions", children: [_jsx("a", { className: "buy", href: p.link, target: "_blank", rel: "noopener sponsored", children: "Ver oferta" }), _jsx("a", { className: "ask", href: waLink(`Olá! Vi no site da BH PRIME o produto: ${p.titulo}. Serve pra mim?`), ...ext, children: "Tirar d\u00FAvida" })] })] })] }));
}
function Chips({ opcoes, valor, onChange }) {
    return (_jsx("div", { className: "row", children: opcoes.map(([v, rotulo]) => (_jsx("button", { className: `chip ${valor === v ? "on" : ""}`, onClick: () => onChange(v), children: rotulo }, v))) }));
}
function Quiz() {
    const [uso, setUso] = useState(null);
    const [orc, setOrc] = useState(null);
    const rec = uso && orc ? recomendar(uso, orc) : null;
    return (_jsx("section", { id: "ajuda", children: _jsx("div", { className: "wrap", children: _jsxs("div", { className: "helper", children: [_jsx("h2", { children: "Qual notebook \u00E9 pra voc\u00EA?" }), _jsx("p", { className: "sub", style: { marginBottom: 6 }, children: "Responda 2 perguntas e veja minha recomenda\u00E7\u00E3o." }), _jsx("label", { children: "Pra que voc\u00EA vai usar?" }), _jsx(Chips, { valor: uso, onChange: setUso, opcoes: [["basico", "Estudo, trabalho e internet"], ["jogos", "Jogos e programas pesados"]] }), _jsx("label", { children: "Quanto quer gastar?" }), _jsx(Chips, { valor: orc, onChange: setOrc, opcoes: [["ate3", "Até R$ 3 mil"], ["ate6", "Até R$ 6 mil"], ["mais", "Mais de R$ 6 mil"]] }), rec && (_jsxs("div", { id: "rec", children: [_jsxs("p", { style: { marginBottom: 14 }, children: [_jsx("b", { children: "Minha recomenda\u00E7\u00E3o:" }), " ", rec.mensagem] }), _jsx("div", { className: "grid products", children: rec.ids.map(id => PRODUTOS.find(p => p.id === id)).filter((p) => !!p).map(p => _jsx(CardProduto, { p: p }, p.id)) })] }))] }) }) }));
}
function Vitrine() {
    const categorias = ["Todos", ...Array.from(new Set(PRODUTOS.map(p => p.categoria)))];
    const [atual, setAtual] = useState("Todos");
    const lista = PRODUTOS.filter(p => atual === "Todos" || p.categoria === atual);
    return (_jsx("section", { id: "vitrine", children: _jsxs("div", { className: "wrap", children: [_jsx("h2", { children: "Vitrine BH PRIME" }), _jsx("p", { className: "sub", children: "Produtos de tecnologia que eu recomendo e que est\u00E3o entre os mais vendidos no Mercado Livre." }), _jsx("div", { className: "filters", children: categorias.map(c => (_jsx("button", { className: `chip ${c === atual ? "on" : ""}`, onClick: () => setAtual(c), children: c }, c))) }), _jsx("div", { className: "grid products", children: lista.map(p => _jsx(CardProduto, { p: p }, p.id)) }), _jsxs("p", { className: "note", children: ["Pre\u00E7os conferidos em ", PRECOS_CONFERIDOS_EM, " e podem mudar no site da loja. Os bot\u00F5es \"Ver oferta\" s\u00E3o links de afiliado: se voc\u00EA comprar por eles, eu recebo uma comiss\u00E3o e voc\u00EA n\u00E3o paga nada a mais. Isso ajuda a manter as dicas gratuitas."] })] }) }));
}
function Instalacao() {
    return (_jsx("section", { children: _jsx("div", { className: "wrap", children: _jsxs("div", { className: "cta-final", children: [_jsx("h2", { children: "Comprou pe\u00E7a nova? Eu instalo." }), _jsx("p", { children: "SSD, mem\u00F3ria, roteador ou notebook novo: eu fa\u00E7o a instala\u00E7\u00E3o, a migra\u00E7\u00E3o dos seus arquivos e deixo tudo configurado." }), _jsx(WhatsButton, { mensagem: "Ol\u00E1! Comprei uma pe\u00E7a/notebook e quero a instala\u00E7\u00E3o e configura\u00E7\u00E3o.", children: "Agendar instala\u00E7\u00E3o" })] }) }) }));
}
export function App() {
    return (_jsxs(_Fragment, { children: [_jsx(Header, {}), _jsxs("main", { children: [_jsx(Hero, {}), _jsx(Servicos, {}), _jsx(Quiz, {}), _jsx(Vitrine, {}), _jsx(Instalacao, {})] }), _jsx("footer", { children: _jsxs("div", { className: "wrap", children: ["BH PRIME \u00B7 Suporte e Consultoria de TI \u00B7 Goi\u00E2nia e Aparecida de Goi\u00E2nia (GO) \u00B7 ", EMAIL, " \u00B7 ", _jsx("a", { href: LINKEDIN, ...ext, children: "LinkedIn" }), _jsx("br", {}), "Site feito em React + TypeScript."] }) }), _jsx(WhatsButton, { mensagem: "Ol\u00E1! Vim pelo site da BH PRIME.", className: "float-wa", children: "WhatsApp" })] }));
}
