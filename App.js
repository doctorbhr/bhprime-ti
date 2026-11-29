import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { EMAIL, LINKEDIN, PRECOS_CONFERIDOS_EM, PRODUTOS, SERVICOS, recomendar, waLink } from "./data.js";
const ext = { target: "_blank", rel: "noopener" };
const CATEGORIAS = ["Todos", ...Array.from(new Set(PRODUTOS.map(p => p.categoria)))];
const precoNumero = (p) => Number(p.preco.replace(/\./g, "").replace(",", "."));
const normalizar = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const maisVendido = (p) => /MAIS VENDIDO|mil vendidos/i.test(p.selo);
function irPara(id) {
    if (typeof document !== "undefined")
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
function Topo({ busca, setBusca, filtro, setFiltro }) {
    return (_jsxs("header", { className: "top", children: [_jsxs("div", { className: "wrap bar", children: [_jsxs("a", { className: "brand", href: "#", children: ["BH ", _jsx("span", { children: "PRIME" })] }), _jsxs("form", { className: "search", role: "search", onSubmit: (e) => { e.preventDefault(); irPara("loja"); }, children: [_jsx("input", { type: "search", placeholder: "Buscar notebook, SSD, headset, roteador...", "aria-label": "Buscar produtos", value: busca, onChange: (e) => { setBusca(e.target.value); setFiltro("Todos"); } }), _jsx("button", { type: "submit", children: "Buscar" })] }), _jsx("a", { className: "wa", href: waLink("Olá! Vim pela loja BH PRIME."), ...ext, children: "WhatsApp" })] }), _jsx("nav", { className: "cats", "aria-label": "Categorias", children: _jsxs("div", { className: "wrap", children: [CATEGORIAS.map(c => (_jsx("button", { className: filtro === c && !busca ? "on" : "", onClick: () => { setFiltro(c); setBusca(""); irPara("loja"); }, children: c }, c))), _jsx("a", { href: "#ajuda", children: "Qual comprar?" }), _jsx("a", { href: "#servicos", children: "Servi\u00E7os de TI" })] }) })] }));
}
function Banner() {
    return (_jsxs("section", { className: "banner", children: [_jsxs("div", { children: [_jsxs("h1", { children: ["Tecnologia com indica\u00E7\u00E3o de ", _jsx("em", { children: "quem entende" }), "."] }), _jsx("p", { children: "Notebooks, upgrades, perif\u00E9ricos e rede escolhidos por um t\u00E9cnico de TI de Goi\u00E2nia. Voc\u00EA compra direto no Mercado Livre, com a garantia e a entrega deles." })] }), _jsxs("div", { className: "perks", children: [_jsxs("div", { className: "perk", children: [_jsx("b", { children: "Compra segura" }), "Pagamento e entrega pelo Mercado Livre"] }), _jsxs("div", { className: "perk", children: [_jsx("b", { children: "D\u00FAvida antes de comprar?" }), "Me chama no WhatsApp que eu te digo se serve"] }), _jsxs("div", { className: "perk", children: [_jsx("b", { children: "Instala\u00E7\u00E3o em Goi\u00E2nia e Aparecida" }), "Eu instalo e configuro o que voc\u00EA comprar"] })] })] }));
}
function CardProduto({ p }) {
    const [inteiro, centavos] = p.preco.split(",");
    return (_jsxs("article", { className: "prod", children: [_jsxs("div", { className: "img", children: [/MAIS VENDIDO/i.test(p.selo) && _jsx("span", { className: "tag", children: "MAIS VENDIDO" }), _jsx("img", { src: p.imagem, alt: p.titulo, loading: "lazy" })] }), _jsxs("div", { className: "body", children: [_jsx("h3", { children: p.titulo }), _jsx("span", { className: "sold", children: p.selo.replace(/MAIS VENDIDO · /i, "") }), _jsxs("div", { className: "price", children: [_jsx("sup", { children: "R$" }), inteiro, centavos ? _jsxs("sup", { children: [",", centavos] }) : null] }), _jsx("p", { className: "why", children: p.porque }), _jsxs("div", { className: "actions", children: [_jsx("a", { className: "buy", href: p.link, target: "_blank", rel: "noopener sponsored", children: "Ver oferta" }), _jsx("a", { className: "ask", href: waLink(`Olá! Vi na loja BH PRIME o produto: ${p.titulo}. Serve pra mim?`), ...ext, children: "Tirar d\u00FAvida no WhatsApp" })] })] })] }));
}
function MaisVendidos() {
    const lista = PRODUTOS.filter(maisVendido);
    return (_jsxs("section", { children: [_jsxs("div", { className: "sec-title", children: [_jsx("h2", { children: "Mais vendidos" }), _jsx("small", { children: "Campe\u00F5es de venda no Mercado Livre" })] }), _jsx("div", { className: "strip", children: lista.map(p => _jsx(CardProduto, { p: p }, p.id)) })] }));
}
function Loja({ busca, filtro, setFiltro }) {
    const [ordem, setOrdem] = useState("relevancia");
    const termo = normalizar(busca.trim());
    let lista = PRODUTOS.filter(p => (filtro === "Todos" || p.categoria === filtro) &&
        (!termo || normalizar(`${p.titulo} ${p.categoria}`).includes(termo)));
    if (ordem !== "relevancia") {
        lista = [...lista].sort((a, b) => ordem === "menor" ? precoNumero(a) - precoNumero(b) : precoNumero(b) - precoNumero(a));
    }
    const titulo = busca ? `Resultados para "${busca}"` : filtro === "Todos" ? "Todos os produtos" : filtro;
    return (_jsxs("section", { id: "loja", children: [_jsx("div", { className: "sec-title", children: _jsx("h2", { children: titulo }) }), _jsxs("div", { className: "toolbar", children: [_jsx("div", { className: "row", style: { marginTop: 0 }, children: CATEGORIAS.map(c => (_jsx("button", { className: `chip ${filtro === c ? "on" : ""}`, onClick: () => setFiltro(c), children: c }, c))) }), _jsxs("div", { children: [_jsxs("span", { className: "count", children: [lista.length, " ", lista.length === 1 ? "produto" : "produtos", " \u00B7 "] }), _jsxs("select", { "aria-label": "Ordenar", value: ordem, onChange: (e) => setOrdem(e.target.value), children: [_jsx("option", { value: "relevancia", children: "Mais relevantes" }), _jsx("option", { value: "menor", children: "Menor pre\u00E7o" }), _jsx("option", { value: "maior", children: "Maior pre\u00E7o" })] })] })] }), lista.length > 0 ? (_jsx("div", { className: "grid", children: lista.map(p => _jsx(CardProduto, { p: p }, p.id)) })) : (_jsxs("div", { className: "empty", children: ["N\u00E3o achei \"", busca, "\" na loja ainda.", " ", _jsx("a", { className: "ask", href: waLink(`Olá! Estou procurando: ${busca}. Pode me indicar um bom?`), ...ext, children: "Me pede no WhatsApp que eu indico um bom" })] })), _jsxs("p", { className: "disclaimer", children: ["Pre\u00E7os conferidos em ", PRECOS_CONFERIDOS_EM, " e podem mudar no Mercado Livre. Os bot\u00F5es \"Ver oferta\" s\u00E3o links de afiliado: se voc\u00EA comprar por eles, eu recebo uma comiss\u00E3o e voc\u00EA n\u00E3o paga nada a mais."] })] }));
}
function Chips({ opcoes, valor, onChange }) {
    return (_jsx("div", { className: "row", children: opcoes.map(([v, rotulo]) => (_jsx("button", { className: `chip ${valor === v ? "on" : ""}`, onClick: () => onChange(v), children: rotulo }, v))) }));
}
function Quiz() {
    const [uso, setUso] = useState(null);
    const [orc, setOrc] = useState(null);
    const rec = uso && orc ? recomendar(uso, orc) : null;
    return (_jsxs("section", { id: "ajuda", className: "helper", children: [_jsx("h2", { children: "N\u00E3o sabe qual notebook comprar?" }), _jsx("p", { className: "sub", children: "Responda 2 perguntas e veja minha recomenda\u00E7\u00E3o." }), _jsx("label", { children: "Pra que voc\u00EA vai usar?" }), _jsx(Chips, { valor: uso, onChange: setUso, opcoes: [["basico", "Estudo, trabalho e internet"], ["jogos", "Jogos e programas pesados"]] }), _jsx("label", { children: "Quanto quer gastar?" }), _jsx(Chips, { valor: orc, onChange: setOrc, opcoes: [["ate3", "Até R$ 3 mil"], ["ate6", "Até R$ 6 mil"], ["mais", "Mais de R$ 6 mil"]] }), rec && (_jsxs("div", { id: "rec", children: [_jsxs("p", { children: [_jsx("b", { children: "Minha recomenda\u00E7\u00E3o:" }), " ", rec.mensagem] }), _jsx("div", { className: "grid", children: rec.ids.map(id => PRODUTOS.find(p => p.id === id)).filter((p) => !!p).map(p => _jsx(CardProduto, { p: p }, p.id)) })] }))] }));
}
function Servicos() {
    return (_jsxs("section", { id: "servicos", children: [_jsxs("div", { className: "sec-title", children: [_jsx("h2", { children: "Servi\u00E7os de TI em Goi\u00E2nia e Aparecida" }), _jsx("small", { children: "Presencial e remoto" })] }), _jsx("div", { className: "services", children: SERVICOS.map(s => (_jsxs("div", { className: "svc", children: [_jsx("div", { className: "ico", children: s.icone }), _jsxs("div", { children: [_jsx("h3", { children: s.titulo }), _jsx("p", { children: s.descricao }), _jsx("a", { href: waLink(s.mensagem), ...ext, children: "Pedir or\u00E7amento \u2192" })] })] }, s.titulo))) })] }));
}
export function App() {
    const [busca, setBusca] = useState("");
    const [filtro, setFiltro] = useState("Todos");
    return (_jsxs(_Fragment, { children: [_jsx(Topo, { busca: busca, setBusca: setBusca, filtro: filtro, setFiltro: setFiltro }), _jsxs("main", { className: "wrap", children: [_jsx(Banner, {}), _jsx(MaisVendidos, {}), _jsx(Loja, { busca: busca, filtro: filtro, setFiltro: setFiltro }), _jsx(Quiz, {}), _jsx(Servicos, {}), _jsxs("section", { className: "install", children: [_jsxs("div", { children: [_jsx("h2", { children: "Comprou? Eu instalo." }), _jsx("p", { children: "SSD, mem\u00F3ria, roteador ou notebook novo: eu instalo, migro seus arquivos e deixo tudo configurado em Goi\u00E2nia e Aparecida de Goi\u00E2nia." })] }), _jsx("a", { className: "btn-wa", href: waLink("Olá! Comprei uma peça/notebook e quero a instalação e configuração."), ...ext, children: "Agendar instala\u00E7\u00E3o" })] })] }), _jsx("footer", { children: _jsxs("div", { className: "wrap", children: ["BH PRIME \u00B7 Loja de tecnologia e suporte de TI \u00B7 Goi\u00E2nia e Aparecida de Goi\u00E2nia (GO) \u00B7 ", EMAIL, " \u00B7 ", _jsx("a", { href: LINKEDIN, ...ext, children: "LinkedIn" }), _jsx("br", {}), "Feito em React + TypeScript."] }) }), _jsx("a", { className: "btn-wa float-wa", href: waLink("Olá! Vim pela loja BH PRIME."), ...ext, children: "WhatsApp" })] }));
}
