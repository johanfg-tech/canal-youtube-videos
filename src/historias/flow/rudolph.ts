import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/fin-dic/rudolph.json";

export const rudolph: HistoriaFlow = {
  id: "rudolph",
  carpeta: "flow-rudolph",
  guion,
  planos: [
    { frase: 0, src: "r01.jpg" },
    { frase: 0, parte: 0.3, src: "v_calle.mp4", video: true },
    { frase: 0, parte: 0.7, src: "r02.jpg" },
    { frase: 1, src: "r03.jpg" },
    { frase: 1, parte: 0.55, src: "r04.jpg" },
    { frase: 2, src: "r05.jpg" },
    { frase: 2, parte: 0.6, src: "r06.jpg" },
    { frase: 3, src: "r07.jpg" },
    { frase: 3, parte: 0.4, src: "v_renito.mp4", video: true },
    { frase: 4, src: "r09.jpg" },
    { frase: 5, src: "r10.jpg" },
    { frase: 5, parte: 0.5, src: "v_almacen.mp4", video: true },
    { frase: 6, src: "r12.jpg" },
    { frase: 7, src: "r11.jpg" },
    { frase: 7, parte: 0.5, src: "r13.jpg" },
    { frase: 8, src: "v_presidente.mp4", video: true },
    { frase: 9, src: "r15.jpg" },
    { frase: 10, src: "v_vaquero.mp4", video: true },
    { frase: 10, parte: 0.55, src: "v_discos.mp4", video: true },
    { frase: 11, src: "v_vuela.mp4", video: true },
  ],
  etiquetas: [
    { frase: 0, texto: "1939", size: 130 },
    { frase: 5, texto: "2.400.000 EJEMPLARES", size: 80, parte: 0.3 },
    { frase: 6, texto: "DERECHOS: LA EMPRESA", color: "ROJO", size: 80, parte: 0.4 },
    { frase: 7, texto: "1946: +3.600.000", size: 90, parte: 0.15 },
    { frase: 8, texto: "1947: LOS DERECHOS, PARA ÉL", color: "VERDE", size: 72, parte: 0.45 },
    { frase: 9, texto: "1949", size: 130 },
  ],
  remate: { frase: 12, pregunta: "¿Conocías esta historia?", fondo: "r18.jpg" },
};
