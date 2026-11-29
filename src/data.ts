// Dados do site Ultra Gamer Place: contato, serviços e vitrine de afiliado.
// Para atualizar preços ou trocar produtos, edite só este arquivo e rode o build.

export const WHATSAPP = "5562982995578";
export const EMAIL = "bhlogistica93@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/bhremer-matheus-b74002241/";
export const PRECOS_CONFERIDOS_EM = "29/11/2026";

export type Uso = "basico" | "jogos";
export type Orcamento = "ate3" | "ate6" | "mais";
export type Categoria = "Notebooks" | "Monitores" | "Upgrades" | "Periféricos" | "Rede";

export interface Servico {
  titulo: string;
  descricao: string;
  mensagem: string;
  icone: string;
}

export interface Produto {
  id: string;
  categoria: Categoria;
  titulo: string;
  preco: string;
  porque: string;
  selo: string;
  link: string;
  imagem: string;
  precoAntigo?: string;   // preço "de" riscado
  parcelas?: string;      // ex.: "10x R$ 279,90 sem juros"
  freteGratis?: boolean;
  nota?: number;          // avaliação de 0 a 5
}

export const waLink = (mensagem: string): string =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

export const SERVICOS: Servico[] = [
  { icone: "⚙", titulo: "Formatação e otimização", descricao: "Computador lento, travando ou com vírus. Formato, instalo o sistema e os programas e deixo rápido de novo.", mensagem: "Olá! Meu computador está lento e quero formatação/otimização." },
  { icone: "⇪", titulo: "Upgrade de SSD e memória", descricao: "A troca que mais deixa um notebook antigo rápido. Indico a peça certa e faço a instalação com migração dos arquivos.", mensagem: "Olá! Quero fazer upgrade de SSD/memória no meu computador." },
  { icone: "⌁", titulo: "Wi-Fi e rede", descricao: "Internet caindo ou sinal fraco em casa ou na empresa. Configuro roteador, repetidor e rede cabeada.", mensagem: "Olá! Estou com problema de Wi-Fi/rede e preciso de ajuda." },
  { icone: "✓", titulo: "Consultoria de compra", descricao: "Vai comprar notebook, PC ou peça? Te digo o que vale a pena pro seu uso e orçamento antes de você gastar.", mensagem: "Olá! Vou comprar um notebook/PC e quero uma recomendação." },
  { icone: "▣", titulo: "Suporte para MEI e empresa", descricao: "Manutenção, backup, e-mail, impressoras e suporte remoto para o seu negócio não parar.", mensagem: "Olá! Tenho uma empresa/MEI e quero suporte de TI." },
  { icone: "⌂", titulo: "Atendimento remoto", descricao: "Muitos problemas eu resolvo sem sair de casa, pelo acesso remoto, no mesmo dia.", mensagem: "Olá! Quero um atendimento remoto de TI." }
];

export const PRODUTOS: Produto[] = [
  { id: "tuf", categoria: "Notebooks", titulo: "Notebook Gamer ASUS TUF A16 · Ryzen 7 · RTX 4050 · 16GB · 512GB · Windows 11", preco: "6.494", porque: "Roda jogos atuais com folga e serve pra edição de vídeo. Já indiquei e cliente comprou.", selo: "+500 vendidos", link: "https://meli.la/13uQRkT", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_674142-MLA113181191955_062026-E.webp" },
  { id: "nitro", categoria: "Notebooks", titulo: "Notebook Gamer Acer Nitro V15 · i5 13ª · RTX 4050 · 8GB · 512GB · 165Hz", preco: "5.499", porque: "Melhor custo-benefício gamer com RTX 4050. Dá pra subir a memória depois.", selo: "Nota 5.0 · +1000 vendidos", link: "https://meli.la/14NbbQn", imagem: "https://http2.mlstatic.com/D_NQ_NP_979248-MLA113556229593_062026-P.webp", precoAntigo: "7.999", parcelas: "10x R$ 549,90 sem juros", freteGratis: true, nota: 5.0 },
  { id: "book4", categoria: "Notebooks", titulo: "Samsung Galaxy Book4 · Intel U300 · 8GB · 256GB · Windows 11", preco: "2.878", porque: "Leve (1,55 kg), com Windows original. Ótimo pra estudo e escritório.", selo: "Nota 4.9 · +50mil vendidos", link: "https://meli.la/1RvDkJY", imagem: "https://http2.mlstatic.com/D_NQ_NP_821317-MLA113071923402_072026-P.webp", precoAntigo: "3.199", parcelas: "10x R$ 287,90 sem juros", freteGratis: true, nota: 4.9 },
  { id: "vivo", categoria: "Notebooks", titulo: "ASUS Vivobook Go 15 · Ryzen 5 7520U · 8GB · 256GB SSD", preco: "2.799", porque: "O mais barato que eu recomendo pra trabalho e estudo. Vem com Linux; eu instalo o Windows se precisar.", selo: "Nota 4.9 · +10mil vendidos", link: "https://meli.la/1PjBtbr", imagem: "https://http2.mlstatic.com/D_NQ_NP_830301-MLA99949667885_112025-P.webp", precoAntigo: "4.199", parcelas: "10x R$ 279,90 sem juros", freteGratis: true, nota: 4.9 },
  { id: "lg24", categoria: "Monitores", titulo: "Monitor Gamer LG UltraGear 24\" IPS Full HD 180Hz 1ms G-Sync 24GS60F", preco: "878,90", precoAntigo: "1.199", parcelas: "10x R$ 87,89 sem juros", porque: "IPS de 180Hz por menos de mil: imagem bonita e fluida pra jogo e trabalho.", selo: "+50mil vendidos", link: "https://meli.la/1Eo4oc2", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_817281-MLA107167838581_022026-E.webp" },
  { id: "acer240", categoria: "Monitores", titulo: "Monitor Gamer Acer Nitro 23,8\" Full HD 240Hz IPS 1ms FreeSync Premium", preco: "729", precoAntigo: "1.099", parcelas: "12x R$ 70,49", porque: "240Hz pelo preço de 144Hz. Pra quem joga competitivo (Fortnite, CS, Valorant).", selo: "+1000 vendidos", link: "https://meli.la/321J7sk", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_767084-MLA116705734366_092026-E.webp" },
  { id: "c920s", categoria: "Periféricos", titulo: "Webcam Logitech C920s Full HD 1080p com Microfone e Tampa de Privacidade", preco: "344,61", precoAntigo: "499", porque: "A webcam padrão de reunião e live: imagem nítida e microfone embutido.", selo: "+50mil vendidos", link: "https://meli.la/2ehLoJt", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_800356-MLA115968610141_082026-E.webp" },
  { id: "nv3", categoria: "Upgrades", titulo: "SSD NVMe Kingston NV3 1TB M.2 2280", preco: "1.099", porque: "Para PC e notebook com slot M.2: muito mais rápido que HD e espaço de sobra.", selo: "Kingston · M.2 NVMe", link: "https://meli.la/13SJYuo", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_691724-MLB82137203105_012025-E.webp" },
  { id: "sandisk", categoria: "Upgrades", titulo: "SSD SanDisk Plus 480GB SATA", preco: "563", porque: "O upgrade clássico pra notebook antigo com HD. Já vendi pela minha indicação.", selo: "SATA 2,5\"", link: "https://meli.la/29yBHuF", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_761060-MLA100045082555_122025-E.webp" },
  { id: "ram", categoria: "Upgrades", titulo: "Memória RAM Macrovip 16GB DDR4 3200MHz", preco: "752,01", porque: "16GB deixa o PC livre pra abrir várias abas, programas e jogos. Confira a compatibilidade comigo antes.", selo: "Nota 4.9 · +500 vendidos", link: "https://meli.la/1VzEgmC", imagem: "https://http2.mlstatic.com/D_NQ_NP_944070-MLA113538130610_072026-P.webp", parcelas: "10x R$ 75,20 sem juros", freteGratis: true, nota: 4.9 },
  { id: "g203", categoria: "Periféricos", titulo: "Mouse Gamer Logitech G203 Lightsync", preco: "106", porque: "O mouse gamer mais vendido: preciso, leve e barato.", selo: "MAIS VENDIDO · +50mil vendidos", link: "https://meli.la/1PbANHK", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_957206-MLA99870256007_112025-E.webp" },
  { id: "fuxi", categoria: "Periféricos", titulo: "Headset Gamer Havit Fuxi H3 · sem fio 2.4G e Bluetooth", preco: "190", porque: "Sem fio, funciona no PC, celular e console. Custo-benefício forte.", selo: "+50mil vendidos", link: "https://meli.la/1GsVqLp", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_839365-MLA115543587488_082026-E.webp" },
  { id: "h2232", categoria: "Periféricos", titulo: "Headset Gamer Havit H2232D RGB", preco: "84", porque: "Headset com fio mais barato que eu indico, com microfone decente.", selo: "+50mil vendidos", link: "https://meli.la/1zNL6gd", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_951677-MLA120548540857_102026-E.webp" },
  { id: "fizz", categoria: "Periféricos", titulo: "Teclado Mecânico Redragon Fizz RGB · Switch Marrom · ABNT2", preco: "168", porque: "Mecânico compacto com Ç (ABNT2). Bom pra jogar e digitar.", selo: "+1000 vendidos", link: "https://meli.la/1faqnxu", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_801113-MLU74087954978_012024-E.webp" },
  { id: "ex1500", categoria: "Rede", titulo: "Roteador TP-Link EX1500 Wi-Fi 6 AX1500 Dual Band", preco: "150", porque: "Wi-Fi 6 barato que resolve sinal fraco em casa. Eu configuro pra você.", selo: "MAIS VENDIDO · +100mil vendidos", link: "https://meli.la/2LtKqdG", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_628878-MLA114426044122_082026-E.webp" }
];

export interface Recomendacao {
  mensagem: string;
  ids: string[];
}

// Regra do quiz "Qual notebook é pra você?"
export function recomendar(uso: Uso, orcamento: Orcamento): Recomendacao {
  if (uso === "basico") {
    return orcamento === "ate3"
      ? { ids: ["vivo", "book4"], mensagem: "Pra estudo e trabalho, esses dois resolvem sem gastar demais." }
      : { ids: ["book4", "vivo"], mensagem: "Pra estudo e trabalho você não precisa gastar mais que isso. Sobra dinheiro pra um SSD extra ou mouse." };
  }
  if (orcamento === "ate3") {
    return { ids: ["vivo"], mensagem: "Com até R$ 3 mil não existe notebook gamer bom. Me chama no WhatsApp que eu te ajudo a montar ou escolher um PC, que sai melhor pra jogo nesse valor." };
  }
  if (orcamento === "ate6") {
    return { ids: ["nitro"], mensagem: "Até R$ 6 mil, esse é o que eu compraria pra jogar." };
  }
  return { ids: ["tuf", "nitro"], mensagem: "Com mais de R$ 6 mil dá pra pegar o TUF com 16GB e Windows já instalado." };
}
