import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/18-argentina-mundial.json";

export const argentinaMundial: HistoriaFlow = {
  id: "argentina-mundial",
  carpeta: "flow-argentina-mundial",
  guion,
  adviento: { puerta: 18, fecha: "18 de diciembre", anio: "2022" },
  planos: [
    { frase: 3, src: "i01.jpg" },
    { frase: 4, src: "v_estadio.mp4", video: true },
    { frase: 5, parte: 0.5, src: "i04.jpg" },
    { frase: 6, src: "v_penalti.mp4", video: true },
    { frase: 7, src: "v_copa.mp4", video: true },
    { frase: 8, src: "v_dinero.mp4", video: true },
    { frase: 9, parte: 0.2, src: "i07.jpg" },
    { frase: 9, parte: 0.55, src: "i08.jpg" },
    { frase: 9, parte: 0.8, src: "i09.jpg" },
    { frase: 10, src: "i10.jpg" },
    { frase: 11, src: "i11.jpg" },
    { frase: 12, src: "v_confeti.mp4", video: true },
    { frase: 14, src: "i12.jpg" },
    { frase: 15, parte: 0.5, src: "i03.jpg" },
    { frase: 16, src: "i13.jpg" },
    { frase: 16, parte: 0.45, src: "v_aficion.mp4", video: true },
    { frase: 17, src: "i14.jpg" },
  ],
  etiquetas: [
    { frase: 3, texto: "EL MUNDIAL MÁS CARO", color: "AMARILLO", size: 72, parte: 0.3 },
    { frase: 6, texto: "3-3 · PENALTIS", size: 84, parte: 0.2 },
    { frase: 9, texto: "220.000 MILLONES $", color: "ROJO", size: 72, parte: 0.4 },
    { frase: 11, texto: "440 MILLONES $ EN PREMIOS", color: "AMARILLO", size: 60, parte: 0.3 },
    { frase: 13, texto: "42 MILLONES $", color: "VERDE", size: 90, parte: 0.4 },
    { frase: 15, texto: "MENOS DEL 0,02 %", color: "ROJO", size: 80, parte: 0.05 },
  ],
  remate: { frase: 17, pregunta: "¿Tú dónde viste esa final?", fondo: "i14.jpg" },
};
