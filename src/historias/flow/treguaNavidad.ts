import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/24-tregua-navidad.json";

export const treguaNavidad: HistoriaFlow = {
  id: "tregua-navidad",
  carpeta: "flow-tregua-navidad",
  guion,
  adviento: { puerta: 24, fecha: "24 de diciembre", anio: "1914" },
  planos: [
    { frase: 3, src: "i01.jpg" },
    { frase: 3, parte: 0.25, src: "c1.mp4", video: true },
    { frase: 4, parte: 0.45, src: "K02.jpg" },
    { frase: 5, src: "K03.jpg" },
    { frase: 5, parte: 0.4, src: "c2.mp4", video: true },
    { frase: 6, src: "c3.mp4", video: true },
    { frase: 7, src: "c4.mp4", video: true },
    { frase: 8, src: "K08.jpg" },
    { frase: 9, src: "c5.mp4", video: true },
    { frase: 9, parte: 0.5, src: "c6.mp4", video: true },
    { frase: 10, src: "c7.mp4", video: true },
    { frase: 11, src: "c8.mp4", video: true },
    { frase: 12, src: "K16.jpg" },
    { frase: 13, src: "c9.mp4", video: true },
    { frase: 14, src: "K18.jpg" },
    { frase: 15, src: "c10.mp4", video: true },
    { frase: 15, parte: 0.6, src: "K20.jpg" },
    { frase: 16, src: "K21.jpg" },
    { frase: 17, parte: 0.1, src: "c11.mp4", video: true },
  ],
  etiquetas: [
    { frase: 9, texto: "SIN ORDEN OFICIAL", color: "AMARILLO", size: 84, parte: 0.3 },
    { frase: 11, texto: "LA MONEDA DE LA PAZ", color: "AMARILLO", size: 80, parte: 0.35 },
    { frase: 13, texto: "SEGÚN ALGUNAS CARTAS", color: "AMARILLO", size: 76, parte: 0.05 },
    { frase: 14, texto: "≈ 100.000 HOMBRES", color: "AMARILLO", size: 90, parte: 0.55 },
  ],
  remate: { frase: 19, pregunta: "¿Tú habrías salido de la trinchera?", fondo: "remate.jpg" },
};
