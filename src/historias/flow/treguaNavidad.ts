import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/24-tregua-navidad.json";

// Puerta 24 v2: cortometraje con voces de personajes (Tom, Karl y el sargento, inventados).
// voz.mp3 ya trae diálogos, efectos y música mezclados (scratchpad build.py).
export const treguaNavidad: HistoriaFlow = {
  id: "tregua-navidad",
  carpeta: "flow-tregua-navidad",
  guion,
  adviento: { puerta: 24, fecha: "24 de diciembre", anio: "1914" },
  planos: [
    { frase: 3, src: "W1.jpg" },
    { frase: 3, parte: 0.200, src: "n1.mp4", video: true },
    { frase: 4, src: "n2.mp4", video: true },
    { frase: 5, src: "n3.mp4", video: true },
    { frase: 6, src: "n4.mp4", video: true },
    { frase: 7, src: "c2.mp4", video: true, desde: 1.5 },
    { frase: 8, src: "c3.mp4", video: true },
    { frase: 9, src: "c4.mp4", video: true },
    { frase: 10, src: "n5.mp4", video: true },
    { frase: 11, src: "n6.mp4", video: true },
    { frase: 12, src: "c5.mp4", video: true },
    { frase: 13, src: "c6.mp4", video: true },
    { frase: 14, src: "c7.mp4", video: true },
    { frase: 15, src: "c8.mp4", video: true },
    { frase: 16, src: "n7.mp4", video: true },
    { frase: 17, src: "c9.mp4", video: true },
    { frase: 18, src: "c10.mp4", video: true },
    { frase: 19, src: "n8.mp4", video: true },
    { frase: 20, src: "n9.mp4", video: true },
    { frase: 21, src: "n12.mp4", video: true },
    { frase: 22, src: "n10.mp4", video: true },
    { frase: 23, src: "n11.mp4", video: true },
    { frase: 24, src: "c11.mp4", video: true },
    { frase: 24, parte: 0.606, src: "K18.jpg" },
  ],
  etiquetas: [
    { frase: 3, texto: "FLANDES · 24 DIC 1914", color: "AMARILLO", size: 74, parte: 0.02, dura: 3.2 },
    { frase: 12, texto: "25 DIC · AMANECER", color: "AMARILLO", size: 74, parte: 0.02, dura: 3.2 },
    { frase: 19, texto: "DÍAS DESPUÉS", color: "AMARILLO", size: 74, parte: 0.02, dura: 3.2 },
  ],
  remate: { frase: 25, pregunta: "¿Tú habrías salido de la trinchera?", fondo: "remate.jpg" },
};
