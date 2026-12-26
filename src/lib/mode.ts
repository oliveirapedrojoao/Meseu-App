// Modos de compilação:
// - "artifact": versão estática publicada (GitHub Pages, artifact) — API no navegador, Pyodide do CDN;
// - "app": aplicação móvel (Capacitor, Android/iOS) — API no dispositivo, Pyodide incluído (funciona sem rede);
// - outros: versão com servidor (Express).
export const NATIVE_APP = import.meta.env?.MODE === "app";
export const STATIC = import.meta.env?.MODE === "artifact" || NATIVE_APP;
