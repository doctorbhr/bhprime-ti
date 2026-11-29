// Tipos mínimos do React (o pacote @types/react não está instalado neste ambiente).
declare module "react" {
  export function useState<T>(inicial: T): [T, (v: T | ((anterior: T) => T)) => void];
}
declare module "react/jsx-runtime" {
  export const jsx: any, jsxs: any, Fragment: any;
}
declare module "react-dom/client" {
  export function hydrateRoot(container: Element, children: any): unknown;
}
declare module "react-dom/server" {
  export function renderToString(children: any): string;
}
declare namespace JSX {
  type Element = any;
  interface IntrinsicElements { [tag: string]: any }
  interface IntrinsicAttributes { key?: string | number }
}
