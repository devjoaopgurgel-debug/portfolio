export type Material = "Plástico" | "Metal" | "Papel";
export type Quote = { weight: number; points: number };
export type DemoState = {
  elapsed?: number;
  step: number;
  running: boolean;
  paused: boolean;
};
export type ComponentId =
  | "display" | "entrada" | "esp32" | "hx711" | "celula" | "plataforma"
  | "sensor" | "servo" | "comporta" | "recipiente" | "alimentacao"
  | "carcaca" | "porta" | "prensa";
