import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { EMAIL, LINKEDIN, PRECOS_CONFERIDOS_EM, PRODUTOS, SERVICOS, recomendar, waLink } from "./data.js";
const ext = { target: "_blank", rel: "noopener" };
const CATEGORIAS = ["Todos", ...Array.from(new Set(PRODUTOS.map(p => p.categoria)))];
const precoNumero = (p) => Number(p.preco.replace(/\./g, "").replace(",", "."));
const normalizar = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const maisVendido = (p) => /MAIS VENDIDO|mil vendidos/i.test(p.selo);
const desconto = (p) => p.precoAntigo ? Math.round((1 - precoNumero(p) / Number(p.precoAntigo.replace(/\./g, "").replace(",", "."))) * 100) : 0;
const FAIXAS = [["todas", "Qualquer preço"], ["ate200", "Até R$ 200"], ["200a1000", "R$ 200 a R$ 1.000"], ["mais1000", "Mais de R$ 1.000"]];
const naFaixa = (p, f) => {
    const v = precoNumero(p);
    return f === "todas" || (f === "ate200" && v <= 200) || (f === "200a1000" && v > 200 && v <= 1000) || (f === "mais1000" && v > 1000);
};
function irPara(id) {
    if (typeof document !== "undefined")
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
function Topo({ busca, setBusca, filtro, setFiltro }) {
    return (_jsxs("header", { className: "top", children: [_jsxs("div", { className: "wrap bar", children: [_jsxs("a", { className: "brand", href: "#", "aria-label": "Ultra Gamer Place - in\u00EDcio", children: [_jsx("span", { className: "logo-cart", children: _jsx(IconeCarrinho, {}) }), _jsxs("span", { className: "logo-text", children: ["Ultra Gamer ", _jsx("span", { children: "Place" })] })] }), _jsxs("form", { className: "search", role: "search", onSubmit: (e) => { e.preventDefault(); irPara("loja"); }, children: [_jsx("input", { type: "search", placeholder: "Buscar notebook, SSD, headset, roteador...", "aria-label": "Buscar produtos", value: busca, onChange: (e) => { setBusca(e.target.value); setFiltro("Todos"); } }), _jsx("button", { type: "submit", children: "Buscar" })] }), _jsx("a", { className: "wa", href: waLink("Olá! Vim pela loja Ultra Gamer Place."), ...ext, children: "Fale conosco" })] }), _jsx("nav", { className: "cats", "aria-label": "Categorias", children: _jsxs("div", { className: "wrap", children: [CATEGORIAS.map(c => (_jsx("button", { className: filtro === c && !busca ? "on" : "", onClick: () => { setFiltro(c); setBusca(""); irPara("loja"); }, children: c }, c))), _jsx("a", { href: "#ajuda", children: "Qual comprar?" }), _jsx("a", { href: "#servicos", children: "Servi\u00E7os de TI" })] }) })] }));
}
function Banner() {
    return (_jsxs("section", { className: "banner", children: [_jsxs("div", { children: [_jsxs("h1", { children: ["Tecnologia com indica\u00E7\u00E3o de ", _jsx("em", { children: "quem entende" }), "."] }), _jsx("p", { children: "Notebooks, upgrades, perif\u00E9ricos e rede escolhidos por um t\u00E9cnico de TI de Goi\u00E2nia. Voc\u00EA compra direto no Mercado Livre, com a garantia e a entrega deles." })] }), _jsxs("div", { className: "perks", children: [_jsxs("div", { className: "perk", children: [_jsx("b", { children: "Compra segura" }), "Pagamento e entrega pelo Mercado Livre"] }), _jsxs("div", { className: "perk", children: [_jsx("b", { children: "D\u00FAvida antes de comprar?" }), "Fale com o vendedor e eu te digo se serve"] }), _jsxs("div", { className: "perk", children: [_jsx("b", { children: "Instala\u00E7\u00E3o em Goi\u00E2nia e Aparecida" }), "Eu instalo e configuro o que voc\u00EA comprar"] })] })] }));
}
function Estrelas({ nota }) {
    const cheias = Math.round(nota);
    return _jsxs("span", { className: "stars", "aria-label": `Nota ${nota} de 5`, children: ["★".repeat(cheias), "☆".repeat(5 - cheias)] });
}
function IconeCarrinho() {
    // Carrinho de supermercado com cesto em grade ("telinha")
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [_jsx("path", { d: "M1.8 3.2h2.7l2.6 11.3h11.1l2.4-8.6H5.6", strokeWidth: "2" }), _jsx("path", { d: "M6.4 9.1h14.2M7.1 12h12.7" }), _jsx("path", { d: "M9.6 5.9l.6 8.6M13.1 5.9v8.6M16.6 5.9l-.6 8.6" }), _jsx("path", { d: "M7.1 14.5l-.8 2.6h13", strokeWidth: "2" }), _jsx("circle", { cx: "8.4", cy: "20", r: "1.6", fill: "currentColor", stroke: "none" }), _jsx("circle", { cx: "17.4", cy: "20", r: "1.6", fill: "currentColor", stroke: "none" })] }));
}
function CardProduto({ p }) {
    const [inteiro, centavos] = p.preco.split(",");
    const off = desconto(p);
    const vendidos = p.selo.replace(/MAIS VENDIDO · /i, "").replace(/Nota [\d.]+ · /, "");
    return (_jsxs("article", { className: "prod", children: [_jsxs("a", { className: "img", href: p.link, target: "_blank", rel: "noopener sponsored", children: [/MAIS VENDIDO/i.test(p.selo) && _jsx("span", { className: "tag", children: "MAIS VENDIDO" }), _jsx("img", { src: p.imagem, alt: p.titulo, loading: "lazy" })] }), _jsxs("div", { className: "body", children: [_jsx("h3", { children: _jsx("a", { href: p.link, target: "_blank", rel: "noopener sponsored", children: p.titulo }) }), _jsxs("div", { className: "sold", children: [p.nota ? _jsxs(_Fragment, { children: [_jsx("b", { children: p.nota.toFixed(1) }), " ", _jsx(Estrelas, { nota: p.nota }), " "] }) : null, _jsx("span", { children: vendidos })] }), p.precoAntigo && _jsxs("s", { className: "old", children: ["R$ ", p.precoAntigo] }), _jsxs("div", { className: "price", children: [_jsxs("span", { children: [_jsx("sup", { children: "R$" }), inteiro, centavos ? _jsx("sup", { children: centavos }) : null] }), off > 0 && _jsxs("span", { className: "off", children: [off, "% OFF"] })] }), p.parcelas && _jsxs("div", { className: "inst", children: ["em ", p.parcelas] }), p.freteGratis && _jsx("div", { className: "ship", children: "Frete gr\u00E1tis" }), _jsxs("p", { className: "why", children: [_jsx("b", { children: "Dica do t\u00E9cnico:" }), " ", p.porque] }), _jsxs("div", { className: "actions", children: [_jsxs("a", { className: "buy", href: p.link, target: "_blank", rel: "noopener sponsored", children: [_jsx(IconeCarrinho, {}), " Ver no Mercado Livre"] }), _jsx("a", { className: "ask", href: waLink(`Olá! Vi na loja Ultra Gamer Place o produto: ${p.titulo}. Serve pra mim?`), ...ext, children: "Falar com o vendedor" })] })] })] }));
}
function Faixas() {
    const ofertas = [...PRODUTOS].filter(p => desconto(p) > 0).sort((a, b) => desconto(b) - desconto(a));
    const vendidos = PRODUTOS.filter(maisVendido);
    return (_jsxs(_Fragment, { children: [_jsxs("section", { children: [_jsxs("div", { className: "sec-title", children: [_jsx("h2", { children: "Ofertas do dia" }), _jsx("small", { children: "Maiores descontos da loja" })] }), _jsx("div", { className: "strip", children: ofertas.map(p => _jsx(CardProduto, { p: p }, p.id)) })] }), _jsxs("section", { children: [_jsxs("div", { className: "sec-title", children: [_jsx("h2", { children: "Mais vendidos" }), _jsx("small", { children: "Campe\u00F5es de venda no Mercado Livre" })] }), _jsx("div", { className: "strip", children: vendidos.map(p => _jsx(CardProduto, { p: p }, p.id)) })] })] }));
}
function Loja({ busca, filtro, setFiltro }) {
    const [ordem, setOrdem] = useState("relevancia");
    const [faixa, setFaixa] = useState("todas");
    const [soDesconto, setSoDesconto] = useState(false);
    const [soFrete, setSoFrete] = useState(false);
    const termo = normalizar(busca.trim());
    let lista = PRODUTOS.filter(p => (filtro === "Todos" || p.categoria === filtro) &&
        (!termo || normalizar(`${p.titulo} ${p.categoria}`).includes(termo)) &&
        naFaixa(p, faixa) && (!soDesconto || desconto(p) > 0) && (!soFrete || !!p.freteGratis));
    if (ordem !== "relevancia") {
        lista = [...lista].sort((a, b) => ordem === "menor" ? precoNumero(a) - precoNumero(b) : precoNumero(b) - precoNumero(a));
    }
    const titulo = busca ? busca : filtro === "Todos" ? "Tecnologia" : filtro;
    const qtd = (c) => PRODUTOS.filter(p => c === "Todos" || p.categoria === c).length;
    return (_jsxs("section", { id: "loja", className: "listing", children: [_jsxs("aside", { className: "filters", children: [_jsxs("p", { className: "crumb", children: ["Tecnologia", filtro !== "Todos" ? ` › ${filtro}` : ""] }), _jsx("h2", { children: titulo }), _jsxs("p", { className: "count", children: [lista.length, " ", lista.length === 1 ? "resultado" : "resultados"] }), _jsxs("div", { className: "toggles", children: [_jsxs("label", { className: "toggle", children: [_jsx("input", { type: "checkbox", checked: soFrete, onChange: (e) => setSoFrete(e.target.checked) }), " ", _jsx("span", { children: "Frete gr\u00E1tis" })] }), _jsxs("label", { className: "toggle", children: [_jsx("input", { type: "checkbox", checked: soDesconto, onChange: (e) => setSoDesconto(e.target.checked) }), " ", _jsx("span", { children: "Com desconto" })] })] }), _jsx("h4", { children: "Categorias" }), _jsx("ul", { children: CATEGORIAS.map(c => (_jsx("li", { children: _jsxs("button", { className: filtro === c ? "on" : "", onClick: () => setFiltro(c), children: [c === "Todos" ? "Todas" : c, " ", _jsxs("small", { children: ["(", qtd(c), ")"] })] }) }, c))) }), _jsx("h4", { children: "Pre\u00E7o" }), _jsx("ul", { children: FAIXAS.map(([f, rotulo]) => (_jsx("li", { children: _jsx("button", { className: faixa === f ? "on" : "", onClick: () => setFaixa(f), children: rotulo }) }, f))) })] }), _jsxs("div", { className: "results", children: [_jsxs("div", { className: "toolbar", children: [_jsxs("span", { className: "count", children: [lista.length, " ", lista.length === 1 ? "resultado" : "resultados"] }), _jsxs("label", { children: ["Ordenar por", " ", _jsxs("select", { value: ordem, onChange: (e) => setOrdem(e.target.value), children: [_jsx("option", { value: "relevancia", children: "Mais relevantes" }), _jsx("option", { value: "menor", children: "Menor pre\u00E7o" }), _jsx("option", { value: "maior", children: "Maior pre\u00E7o" })] })] })] }), lista.length > 0 ? (_jsx("div", { className: "grid", children: lista.map(p => _jsx(CardProduto, { p: p }, p.id)) })) : (_jsxs("div", { className: "empty", children: ["N\u00E3o achei \"", busca || filtro, "\" com esses filtros.", " ", _jsx("a", { className: "ask", href: waLink(`Olá! Estou procurando: ${busca || filtro}. Pode me indicar um bom?`), ...ext, children: "Fale com o vendedor que eu indico um bom" })] })), _jsxs("p", { className: "disclaimer", children: ["Pre\u00E7os conferidos em ", PRECOS_CONFERIDOS_EM, " e podem mudar no Mercado Livre. A compra, o pagamento e a entrega s\u00E3o feitos pelo Mercado Livre. A Ultra Gamer Place n\u00E3o \u00E9 o Mercado Livre: os bot\u00F5es levam a links de afiliado, e se voc\u00EA comprar por eles eu recebo uma comiss\u00E3o sem custo extra pra voc\u00EA."] })] })] }));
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
    return (_jsxs(_Fragment, { children: [_jsx(Topo, { busca: busca, setBusca: setBusca, filtro: filtro, setFiltro: setFiltro }), _jsxs("main", { className: "wrap", children: [_jsx(Banner, {}), _jsx(Faixas, {}), _jsx(Loja, { busca: busca, filtro: filtro, setFiltro: setFiltro }), _jsx(Quiz, {}), _jsx(Servicos, {}), _jsxs("section", { className: "install", children: [_jsxs("div", { children: [_jsx("h2", { children: "Comprou? Eu instalo." }), _jsx("p", { children: "SSD, mem\u00F3ria, roteador ou notebook novo: eu instalo, migro seus arquivos e deixo tudo configurado em Goi\u00E2nia e Aparecida de Goi\u00E2nia." })] }), _jsx("a", { className: "btn-wa", href: waLink("Olá! Comprei uma peça/notebook e quero a instalação e configuração."), ...ext, children: "Agendar instala\u00E7\u00E3o" })] })] }), _jsx("footer", { children: _jsxs("div", { className: "wrap", children: ["Ultra Gamer Place \u00B7 Loja de tecnologia e suporte de TI \u00B7 Goi\u00E2nia e Aparecida de Goi\u00E2nia (GO) \u00B7 ", EMAIL, " \u00B7 ", _jsx("a", { href: LINKEDIN, ...ext, children: "LinkedIn" }), _jsx("br", {}), "Feito em React + TypeScript."] }) }), _jsx("a", { className: "btn-wa float-wa", href: waLink("Olá! Vim pela loja Ultra Gamer Place."), ...ext, children: "Fale conosco" })] }));
}
