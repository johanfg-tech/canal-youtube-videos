import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/fin-dic/tarjeta.json";

export const tarjeta: HistoriaFlow = {
  id: "tarjeta",
  carpeta: "flow-tarjeta",
  guion,
  planos: [
    { frase: 0, src: "t01.jpg" },
    { frase: 0, parte: 0.5, src: "v_cartas.mp4", video: true },
    { frase: 1, src: "t02.jpg" },
    { frase: 2, src: "t03.jpg" },
    { frase: 3, src: "v_correos.mp4", video: true },
    { frase: 4, src: "t06.jpg" },
    { frase: 4, parte: 0.55, src: "t07.jpg" },
    { frase: 5, src: "t09.jpg" },
    { frase: 6, src: "v_imprenta.mp4", video: true },
    { frase: 6, parte: 0.6, src: "t10.jpg" },
    { frase: 7, src: "t11.jpg" },
    { frase: 8, src: "t12.jpg" },
    { frase: 9, src: "v_cartero.mp4", video: true },
    { frase: 10, src: "t14.jpg" },
    { frase: 11, src: "v_subasta.mp4", video: true },
    { frase: 12, src: "t16.jpg" },
  ],
  etiquetas: [
    { frase: 0, texto: "LONDRES, 1843", size: 100 },
    { frase: 2, texto: "SELLO DE 1 PENIQUE", color: "ROJO", size: 85, parte: 0.3 },
    { frase: 6, texto: "1.000 TARJETAS", size: 95, parte: 0.1 },
    { frase: 6, texto: "1 CHELÍN CADA UNA", color: "ROJO", size: 85, parte: 0.65 },
    { frase: 10, texto: "QUEDAN UNAS 12", size: 95, parte: 0.2 },
    { frase: 11, texto: "2001: +£20.000", color: "VERDE", size: 95, parte: 0.3 },
  ],
  remate: { frase: 13, pregunta: "¿Tú todavía envías tarjetas?", fondo: "t02.jpg" },
};
