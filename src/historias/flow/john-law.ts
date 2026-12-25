import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/fin-dic/john-law.json";

export const johnLaw: HistoriaFlow = {
  id: "john-law",
  carpeta: "flow-john-law",
  guion,
  planos: [
    { frase: 0, src: "j01.jpg" },
    { frase: 0, parte: 0.5, src: "v_duelo.mp4", video: true },
    { frase: 1, src: "j02.jpg" },
    { frase: 2, src: "j03.jpg" },
    { frase: 3, src: "j04.jpg" },
    { frase: 4, src: "v_imprenta.mp4", video: true },
    { frase: 4, parte: 0.55, src: "j06.jpg" },
    { frase: 5, src: "j07.jpg" },
    { frase: 5, parte: 0.55, src: "v_barco.mp4", video: true },
    { frase: 6, src: "v_multitud.mp4", video: true },
    { frase: 7, src: "j09.jpg" },
    { frase: 8, src: "j11.jpg" },
    { frase: 9, src: "v_cola.mp4", video: true },
    { frase: 10, src: "j13.jpg" },
    { frase: 11, src: "j14.jpg" },
    { frase: 11, parte: 0.5, src: "j15.jpg" },
    { frase: 12, src: "j16.jpg" },
  ],
  etiquetas: [
    { frase: 0, texto: "LONDRES, 1694", size: 90, parte: 0.3 },
    { frase: 2, texto: "FRANCIA, 1716", size: 90, parte: 0.2 },
    { frase: 5, texto: "COMPAÑÍA DEL MISISIPI", size: 75, parte: 0.2 },
    { frase: 6, texto: "500 → 10.000 LIBRAS", color: "VERDE", size: 85, parte: 0.3 },
    { frase: 7, texto: "MILLONARIO", color: "VERDE", size: 110, parte: 0.4 },
    { frase: 9, texto: "1720", color: "ROJO", size: 120, parte: 0.1 },
    { frase: 12, texto: "BURBUJA", color: "ROJO", size: 120, parte: 0.3 },
  ],
  remate: { frase: 13, pregunta: "¿Habrías comprado?", fondo: "j07.jpg" },
};
