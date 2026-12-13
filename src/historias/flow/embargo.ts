import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/22-embargo.json";

export const embargo: HistoriaFlow = {
  id: "embargo",
  carpeta: "flow-embargo",
  guion,
  adviento: { puerta: 22, fecha: "22 de diciembre", anio: "1807" },
  planos: [
    { frase: 3, src: "i01.jpg" },
    { frase: 3, parte: 0.55, src: "i07.jpg" },
    { frase: 4, src: "i02.jpg" },
    { frase: 4, parte: 0.45, src: "v_canon.mp4", video: true },
    { frase: 5, src: "i04.jpg" },
    { frase: 5, parte: 0.5, src: "i05.jpg" },
    { frase: 6, src: "v_puertovacio.mp4", video: true },
    { frase: 7, src: "i08.jpg" },
    { frase: 7, parte: 0.5, src: "v_monedas.mp4", video: true },
    { frase: 8, src: "i06.jpg" },
    { frase: 8, parte: 0.4, src: "v_muelle.mp4", video: true },
    { frase: 9, src: "v_contrabando.mp4", video: true },
    { frase: 10, src: "i11.jpg" },
    { frase: 10, parte: 0.55, src: "i13.jpg" },
    { frase: 11, src: "i12.jpg" },
    { frase: 12, src: "v_zarpan.mp4", video: true },
  ],
  etiquetas: [
    { frase: 7, texto: "108 M$ → 22 M$", color: "ROJO", size: 90, parte: 0.3 },
    { frase: 10, texto: "EMBARGO ↔ O GRAB ME", color: "AMARILLO", size: 70, parte: 0.45 },
    { frase: 12, texto: "LEY ANULADA", color: "VERDE", size: 86, parte: 0.2 },
  ],
  remate: { frase: 13, pregunta: "¿Tú crees que fue una buena idea?", fondo: "i14.jpg" },
};
