import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/fin-dic/uvas.json";

// Especial Nochevieja 2026: de dónde vienen las 12 uvas (Madrid 1882 / Alicante 1909).
export const uvas: HistoriaFlow = {
  id: "uvas",
  carpeta: "flow-uvas",
  guion,
  planos: [
    { frase: 0, src: "uvas.jpg" },
    { frase: 1, src: "reloj.jpg" },
    { frase: 2, src: "v_sol.mp4", video: true },
    { frase: 3, src: "salon.jpg" },
    { frase: 4, src: "pueblo.jpg" },
    { frase: 5, src: "v_burla.mp4", video: true },
    { frase: 5, parte: 0.55, src: "burla.jpg" },
    { frase: 6, src: "v_vinedo.mp4", video: true },
    { frase: 7, src: "cosecha.jpg" },
    { frase: 8, src: "idea.jpg" },
    { frase: 8, parte: 0.5, src: "v_puesto.mp4", video: true },
    { frase: 9, src: "familia1900.jpg" },
    { frase: 9, parte: 0.55, src: "puesto.jpg" },
    { frase: 10, src: "v_barco.mp4", video: true },
    { frase: 10, parte: 0.6, src: "latam.jpg" },
    { frase: 11, src: "v_mesa.mp4", video: true },
    { frase: 11, parte: 0.35, src: "v_maleta.mp4", video: true },
    { frase: 11, parte: 0.72, src: "bufanda.jpg" },
    { frase: 12, src: "v_familia.mp4", video: true },
    { frase: 13, src: "v_fuegos.mp4", video: true },
    { frase: 14, src: "fuegos.jpg" },
    { frase: 15, src: "v_brindis.mp4", video: true },
  ],
  etiquetas: [
    { frase: 0, texto: "12 UVAS · 12 CAMPANADAS", size: 70, parte: 0.3 },
    { frase: 2, texto: "MADRID, 1882", size: 95, parte: 0.1 },
    { frase: 6, texto: "1909", color: "VERDE", size: 120, parte: 0.4 },
    { frase: 7, texto: "ALICANTE", size: 100, parte: 0.2 },
    { frase: 8, texto: "UVAS DE LA SUERTE", color: "VERDE", size: 80, parte: 0.6 },
    { frase: 12, texto: "MARKETING", color: "VERDE", size: 110, parte: 0.5 },
    { frase: 14, texto: "¡FELIZ 2027!", color: "VERDE", size: 110, parte: 0.1 },
  ],
  remate: { frase: 15, pregunta: "¿Ya tienes tus 12 uvas?", fondo: "brindis.jpg" },
};
