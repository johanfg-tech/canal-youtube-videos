import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/23-reserva-federal.json";

export const reservaFederal: HistoriaFlow = {
  id: "reserva-federal",
  carpeta: "flow-reserva-federal",
  guion,
  adviento: { puerta: 23, fecha: "23 de diciembre", anio: "1913" },
  planos: [
    { frase: 3, src: "i01.jpg" },
    { frase: 3, parte: 0.4, src: "v_nieve.mp4", video: true },
    { frase: 4, src: "v_panico.mp4", video: true },
    { frase: 5, src: "i03.jpg" },
    { frase: 7, src: "i04.jpg" },
    { frase: 7, parte: 0.5, src: "v_isla.mp4", video: true },
    { frase: 8, src: "i06.jpg" },
    { frase: 8, parte: 0.55, src: "i07.jpg" },
    { frase: 9, src: "v_reunion.mp4", video: true },
    { frase: 9, parte: 0.6, src: "i08.jpg" },
    { frase: 10, src: "i09.jpg" },
    { frase: 10, parte: 0.3, src: "v_firma.mp4", video: true },
    { frase: 10, parte: 0.8, src: "i10.jpg" },
    { frase: 11, src: "i11.jpg" },
    { frase: 11, parte: 0.28, src: "v_billete.mp4", video: true },
    { frase: 11, parte: 0.6, src: "i12.jpg" },
    { frase: 11, parte: 0.8, src: "i13.jpg" },
  ],
  etiquetas: [
    { frase: 4, texto: "PÁNICO DE 1907", color: "ROJO", size: 90, parte: 0.3 },
    { frase: 7, texto: "ISLA DE JEKYLL", color: "AMARILLO", size: 90, parte: 0.55 },
    { frase: 11, texto: "−95 %", color: "ROJO", size: 120, parte: 0.12, dura: 3 },
    { frase: 11, texto: "1 $ (1913) ≈ 30 $ HOY", color: "AMARILLO", size: 76, parte: 0.62 },
  ],
  remate: { frase: 12, pregunta: "¿Tú sabías que la Reserva Federal nació así?", fondo: "i14.jpg" },
};
