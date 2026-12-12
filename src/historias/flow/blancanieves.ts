import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/adviento/21-blancanieves.json";

export const blancanieves: HistoriaFlow = {
  id: "blancanieves",
  carpeta: "flow-blancanieves",
  guion,
  adviento: { puerta: 21, fecha: "21 de diciembre", anio: "1937" },
  planos: [
    { frase: 3, src: "i01.jpg" },
    { frase: 3, parte: 0.45, src: "v_focos.mp4", video: true },
    { frase: 5, src: "v_lapices.mp4", video: true },
    { frase: 6, src: "i03.jpg" },
    { frase: 7, src: "v_artistas.mp4", video: true },
    { frase: 8, parte: 0.25, src: "i07.jpg" },
    { frase: 9, src: "i06.jpg" },
    { frase: 9, parte: 0.55, src: "i08.jpg" },
    { frase: 10, src: "v_proyector.mp4", video: true },
    { frase: 11, src: "i09.jpg" },
    { frase: 12, src: "i10.jpg" },
    { frase: 13, src: "v_aplauso.mp4", video: true },
    { frase: 14, src: "i12.jpg" },
    { frase: 14, parte: 0.5, src: "i13.jpg" },
    { frase: 15, src: "i14.jpg" },
  ],
  etiquetas: [
    { frase: 3, texto: "«LA LOCURA DE DISNEY»", color: "AMARILLO", size: 70, parte: 0.4 },
    { frase: 7, texto: "250.000 $", color: "VERDE", size: 96, parte: 0.5 },
    { frase: 8, texto: "≈ 1.500.000 $", color: "ROJO", size: 96, parte: 0.3 },
    { frase: 14, texto: "LA MÁS TAQUILLERA", color: "AMARILLO", size: 80, parte: 0.05 },
  ],
  remate: { frase: 15, pregunta: "¿Tú habrías confiado en Walt?", fondo: "i14.jpg" },
};
