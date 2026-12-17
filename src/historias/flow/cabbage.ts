import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/fin-dic/cabbage.json";

export const cabbage: HistoriaFlow = {
  id: "cabbage",
  carpeta: "flow-cabbage",
  guion,
  planos: [
    { frase: 0, src: "c01.jpg" },
    { frase: 0, parte: 0.55, src: "c02.jpg" },
    { frase: 1, src: "c07.jpg" },
    { frase: 2, src: "c03.jpg" },
    { frase: 3, src: "c05.jpg" },
    { frase: 4, src: "c04.jpg" },
    { frase: 5, src: "c06.jpg" },
    { frase: 6, src: "c09.jpg" },
    { frase: 6, parte: 0.45, src: "v_fabrica.mp4", video: true },
    { frase: 7, src: "v_cola.mp4", video: true },
    { frase: 8, src: "v_multitud.mp4", video: true },
    { frase: 9, src: "v_dependiente.mp4", video: true },
    { frase: 9, parte: 0.55, src: "c13.jpg" },
    { frase: 10, src: "c14.jpg" },
    { frase: 10, parte: 0.4, src: "v_caja.mp4", video: true },
    { frase: 11, src: "c15.jpg" },
    { frase: 11, parte: 0.35, src: "v_humo.mp4", video: true },
    { frase: 12, src: "c17.jpg" },
  ],
  etiquetas: [
    { frase: 0, texto: "1983", size: 130 },
    { frase: 6, texto: "COLECO, 1982", size: 90, parte: 0.1 },
    { frase: 8, texto: "5.000 PERSONAS · 120 MUÑECAS", size: 70, parte: 0.4 },
    { frase: 10, texto: "3.200.000 MUÑECAS", color: "VERDE", size: 80, parte: 0.2 },
    { frase: 12, texto: "1988: QUIEBRA", color: "ROJO", size: 100, parte: 0.3 },
  ],
  remate: { frase: 13, pregunta: "¿Te habrías peleado por una?", fondo: "c18.jpg" },
};
