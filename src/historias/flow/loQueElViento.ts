import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/15-lo-que-el-viento.json";

export const loQueElViento: HistoriaFlow = {
  id: "lo-que-el-viento",
  carpeta: "flow-lo-que-el-viento",
  guion,
  adviento: { puerta: 15, fecha: "15 de diciembre", anio: "1939" },
  planos: [
    { frase: 3, src: "i01.jpg" },
    { frase: 3, parte: 0.5, src: "v_proyector.mp4", video: true },
    { frase: 4, src: "v_estreno.mp4", video: true },
    { frase: 5, parte: 0.4, src: "v_focos.mp4", video: true },
    { frase: 6, src: "i03.jpg" },
    { frase: 6, parte: 0.5, src: "i04.jpg" },
    { frase: 7, src: "v_plato.mp4", video: true },
    { frase: 7, parte: 0.4, src: "i06.jpg" },
    { frase: 7, parte: 0.7, src: "i07.jpg" },
    { frase: 8, src: "i08.jpg" },
    { frase: 9, src: "v_aplausos.mp4", video: true },
    { frase: 9, parte: 0.55, src: "v_estatuillas.mp4", video: true },
    { frase: 10, src: "i12.jpg" },
    { frase: 10, parte: 0.55, src: "i02.jpg" },
    { frase: 11, src: "i13.jpg" },
    { frase: 11, parte: 0.55, src: "i10.jpg" },
  ],
  etiquetas: [
    { frase: 3, texto: "LA MÁS TAQUILLERA", color: "AMARILLO", size: 80, parte: 0.4 },
    { frase: 5, texto: "1 MILLÓN DE PERSONAS", size: 72, parte: 0.2 },
    { frase: 6, texto: "50.000 $", color: "VERDE", size: 96, parte: 0.45 },
    { frase: 7, texto: "CASI 4 MILLONES $", color: "ROJO", size: 80, parte: 0.1 },
    { frase: 9, texto: "8 ÓSCAR", color: "AMARILLO", size: 96, parte: 0.3 },
    { frase: 10, texto: "1.ª PERSONA NEGRA EN GANAR", size: 62, parte: 0.2 },
    { frase: 11, texto: "SUPERA A AVATAR Y TITANIC", color: "VERDE", size: 62, parte: 0.3 },
  ],
  remate: { frase: 12, pregunta: "¿Tú la has visto entera?", fondo: "i14.jpg" },
};
