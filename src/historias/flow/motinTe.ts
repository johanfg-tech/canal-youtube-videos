import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/16-motin-te.json";

export const motinTe: HistoriaFlow = {
  id: "motin-te",
  carpeta: "flow-motin-te",
  guion,
  adviento: { puerta: 16, fecha: "16 de diciembre", anio: "1773" },
  planos: [
    { frase: 3, src: "i10.jpg" },
    { frase: 3, parte: 0.5, src: "v_agua.mp4", video: true },
    { frase: 4, src: "i02.jpg" },
    { frase: 5, parte: 0.3, src: "i03.jpg" },
    { frase: 5, parte: 0.7, src: "i04.jpg" },
    { frase: 6, src: "v_taberna.mp4", video: true },
    { frase: 7, src: "i06.jpg" },
    { frase: 7, parte: 0.5, src: "i05.jpg" },
    { frase: 8, src: "v_antorchas.mp4", video: true },
    { frase: 8, parte: 0.5, src: "i08.jpg" },
    { frase: 8, parte: 0.75, src: "v_cajas.mp4", video: true },
    { frase: 9, src: "i11.jpg" },
    { frase: 10, src: "v_buques.mp4", video: true },
    { frase: 10, parte: 0.6, src: "i12.jpg" },
    { frase: 11, src: "v_soldados.mp4", video: true },
    { frase: 12, src: "i14.jpg" },
  ],
  etiquetas: [
    { frase: 3, texto: "UNA FORTUNA AL MAR", color: "AMARILLO", size: 80, parte: 0.1 },
    { frase: 6, texto: "SIN VOTO NO HAY IMPUESTOS", size: 62, parte: 0.15 },
    { frase: 8, texto: "342 CAJAS DE TÉ", color: "ROJO", size: 84, parte: 0.6 },
    { frase: 9, texto: "+1 MILLÓN $ DE HOY", color: "VERDE", size: 80, parte: 0.3 },
    { frase: 10, texto: "PUERTO CERRADO", color: "ROJO", size: 84, parte: 0.2 },
    { frase: 11, texto: "GUERRA", color: "ROJO", size: 110, parte: 0.3 },
  ],
  remate: { frase: 13, pregunta: "¿Tú pagarías impuestos sin poder votar?", fondo: "i14.jpg" },
};
