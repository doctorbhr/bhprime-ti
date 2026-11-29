// Gera dist/index.html com o HTML do App já renderizado (SEO) + o React para hidratar no navegador.
import { renderToString } from "react-dom/server";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { jsx } from "react/jsx-runtime";
import { App } from "../dist/App.js";

const REACT = "19.2.8";
const body = renderToString(jsx(App, {}));

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BH PRIME | Loja de Tecnologia e Suporte de TI em Goiânia</title>
<meta name="description" content="Notebooks, SSD, memória, headsets e roteadores com indicação de técnico de TI. Compra segura no Mercado Livre e instalação em Goiânia e Aparecida de Goiânia.">
<meta property="og:title" content="BH PRIME | Loja de Tecnologia e Suporte de TI em Goiânia">
<meta property="og:description" content="Suporte técnico, upgrades, Wi-Fi e consultoria de compra de notebook. Atendimento em Goiânia e Aparecida de Goiânia.">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0b0f17">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"ProfessionalService","name":"BH PRIME Suporte e Consultoria de TI","description":"Suporte técnico, manutenção, upgrades, redes e consultoria de TI para pessoas, MEIs e pequenas empresas.","telephone":"+55-62-98299-5578","email":"bhremermts@gmail.com","areaServed":[{"@type":"City","name":"Goiânia"},{"@type":"City","name":"Aparecida de Goiânia"}],"url":"https://doctorbhr.github.io/bhprime-ti/","sameAs":["https://www.linkedin.com/in/bhremer-matheus-b74002241/"]}
</script>
<link rel="stylesheet" href="styles.css">
<script type="importmap">
{"imports":{
  "react":"https://esm.sh/react@${REACT}",
  "react/jsx-runtime":"https://esm.sh/react@${REACT}/jsx-runtime",
  "react-dom/client":"https://esm.sh/react-dom@${REACT}/client?deps=react@${REACT}"
}}
</script>
<script type="module" src="main.js"></script>
</head>
<body>
<div id="root">${body}</div>
</body>
</html>
`;

writeFileSync("dist/index.html", html);
const css = readFileSync("src/styles.css", "utf8") ;
writeFileSync("dist/styles.css", css);
console.log("index.html:", html.length, "bytes");
