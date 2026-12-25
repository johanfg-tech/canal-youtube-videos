import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/fin-dic/hershey.json";

export const hershey: HistoriaFlow = {
  id: "hershey",
  carpeta: "flow-hershey",
  guion,
  planos: [
    { frase: 0, src: "h01.jpg" },
    { frase: 1, src: "h02.jpg" },
    { frase: 2, src: "h03.jpg" },
    { frase: 3, src: "v_nuevayork.mp4", video: true },
    { frase: 4, src: "h05.jpg" },
    { frase: 5, src: "v_caramelo.mp4", video: true },
    { frase: 6, src: "v_fabrica.mp4", video: true },
    { frase: 6, parte: 0.55, src: "h08.jpg" },
    { frase: 7, src: "h09.jpg" },
    { frase: 7, parte: 0.55, src: "v_vacas.mp4", video: true },
    { frase: 8, src: "h11.jpg" },
    { frase: 8, parte: 0.55, src: "h12.jpg" },
    { frase: 9, src: "h15.jpg" },
    { frase: 10, src: "h13.jpg" },
    { frase: 10, parte: 0.5, src: "h14.jpg" },
    { frase: 11, src: "h10.jpg" },
    { frase: 12, src: "h16.jpg" },
  ],
  etiquetas: [
    { frase: 0, texto: "2 QUIEBRAS", color: "ROJO", size: 110 },
    { frase: 1, texto: "FILADELFIA, 1876", size: 90, parte: 0.3 },
    { frase: 6, texto: "$1.000.000", color: "VERDE", size: 110, parte: 0.3 },
    { frase: 8, texto: "1907: LOS KISSES", size: 90, parte: 0.1 },
    { frase: 9, texto: "1918", size: 120, parte: 0.3 },
    { frase: 11, texto: "+$20.000 MILLONES", color: "VERDE", size: 85, parte: 0.3 },
  ],
  remate: { frase: 13, pregunta: "¿Te habrías rendido?", fondo: "h09.jpg" },
};
