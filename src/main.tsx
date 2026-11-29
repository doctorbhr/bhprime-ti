import { hydrateRoot } from "react-dom/client";
import { App } from "./App.js";

// O HTML já vem pré-renderizado (bom para o Google); aqui o React só "acorda" a página.
hydrateRoot(document.getElementById("root")!, <App />);
