import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/17-hermanos-wright.json";

export const hermanosWright: HistoriaFlow = {
  id: "hermanos-wright",
  carpeta: "flow-hermanos-wright",
  guion,
  adviento: { puerta: 17, fecha: "17 de diciembre", anio: "1903" },
  planos: [
    { frase: 3, src: "i02.jpg" },
    { frase: 3, parte: 0.45, src: "v_taller.mp4", video: true },
    { frase: 4, src: "v_dunas.mp4", video: true },
    { frase: 5, src: "i05.jpg" },
    { frase: 5, parte: 0.35, src: "v_bicis.mp4", video: true },
    { frase: 5, parte: 0.7, src: "i06.jpg" },
    { frase: 6, src: "i07.jpg" },
    { frase: 6, parte: 0.35, src: "i08.jpg" },
    { frase: 6, parte: 0.68, src: "i03.jpg" },
    { frase: 7, src: "v_langley.mp4", video: true },
    { frase: 8, src: "i10.jpg" },
    { frase: 8, parte: 0.4, src: "v_despegue.mp4", video: true, desde: 2.6 },
    { frase: 9, src: "v_vuelo.mp4", video: true, desde: 3.0 },
    { frase: 9, parte: 0.5, src: "i11.jpg" },
    { frase: 10, src: "i15.jpg" },
    { frase: 11, src: "i13.jpg" },
    { frase: 11, parte: 0.5, src: "i12.jpg" },
    { frase: 12, src: "i14.jpg" },
  ],
  etiquetas: [
    { frase: 3, texto: "70 VECES MÁS DINERO", color: "AMARILLO", size: 74, parte: 0.45 },
    { frase: 6, texto: "70.000 $", color: "VERDE", size: 96, parte: 0.4 },
    { frase: 7, texto: "AL RÍO", color: "ROJO", size: 110, parte: 0.3 },
    { frase: 9, texto: "12 SEGUNDOS · 37 METROS", size: 62, parte: 0.2 },
    { frase: 10, texto: "PRIMER VUELO CON MOTOR", color: "AMARILLO", size: 64, parte: 0.2 },
    { frase: 11, texto: "MENOS DE 1.000 $", color: "VERDE", size: 84, parte: 0.3 },
  ],
  remate: { frase: 12, pregunta: "¿Mucho dinero o mucha paciencia?", fondo: "i14.jpg" },
};
