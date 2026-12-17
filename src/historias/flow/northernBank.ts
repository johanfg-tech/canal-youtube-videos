import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/fin-dic/northern-bank.json";

export const northernBank: HistoriaFlow = {
  id: "northern-bank",
  carpeta: "flow-northern-bank",
  guion,
  planos: [
    { frase: 0, src: "n01.jpg" },
    { frase: 0, parte: 0.45, src: "v_calle.mp4", video: true },
    { frase: 1, src: "n02.jpg" },
    { frase: 2, src: "n03.jpg" },
    { frase: 3, src: "n04.jpg" },
    { frase: 4, src: "n05.jpg" },
    { frase: 5, src: "v_bolsa.mp4", video: true },
    { frase: 6, src: "n07.jpg" },
    { frase: 6, parte: 0.35, src: "v_furgoneta.mp4", video: true },
    { frase: 7, src: "n08.jpg" },
    { frase: 8, src: "v_imprenta.mp4", video: true },
    { frase: 9, src: "n13.jpg" },
    { frase: 10, src: "n10.jpg" },
    { frase: 11, src: "n14.jpg" },
    { frase: 11, parte: 0.4, src: "n11.jpg" },
    { frase: 11, parte: 0.7, src: "n12.jpg" },
    { frase: 12, src: "n15.jpg" },
    { frase: 12, parte: 0.5, src: "n16.jpg" },
  ],
  etiquetas: [
    { frase: 0, texto: "20 DIC 2004", size: 110 },
    { frase: 1, texto: "£26.500.000", color: "ROJO", size: 110, parte: 0.1 },
    { frase: 5, texto: "£1.000.000 DE PRUEBA", size: 80, parte: 0.3 },
    { frase: 10, texto: "£10: MARRÓN → VERDE", color: "VERDE", size: 80, parte: 0.1 },
    { frase: 11, texto: "PAPEL MOJADO", color: "ROJO", size: 100, parte: 0.72 },
    { frase: 12, texto: "COSTE: £5 MILLONES", size: 85, parte: 0.2 },
  ],
  remate: { frase: 13, pregunta: "¿Qué te parece el truco?", fondo: "n09.jpg" },
};
