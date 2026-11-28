import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/historias/exito-cartagena.json";

// Toma de rehenes en un Éxito de Cartagena (24-25 nov 2026) y el fallo de 170 millones que el Distrito nunca le pagó al abatido.
export const exitoCartagena: HistoriaFlow = {
  id: "exito-cartagena",
  carpeta: "flow-exito-cartagena",
  guion,
  planos: [
    { frase: 0, src: "i01.jpg" },
    { frase: 1, src: "i02.jpg" },
    { frase: 2, src: "i03.jpg" },
    { frase: 3, src: "i04.jpg" },
    { frase: 4, src: "i05.jpg" },
    { frase: 5, src: "i07.jpg" },
    { frase: 5, parte: 0.55, src: "i08.jpg" },
    { frase: 6, src: "i10.jpg" },
    { frase: 7, src: "i11.jpg" },
    { frase: 8, src: "i12.jpg" },
    { frase: 9, src: "i06.jpg" },
    { frase: 10, src: "i13.jpg" },
    { frase: 11, src: "i09.jpg" },
    { frase: 12, src: "i14.jpg" },
    { frase: 12, parte: 0.5, src: "i15.jpg" },
    { frase: 13, src: "i16.jpg" },
    { frase: 14, src: "i17.jpg" },
  ],
  etiquetas: [
    { frase: 0, texto: "87 PERSONAS", size: 110, parte: 0.1 },
    { frase: 1, texto: "CASI 18 HORAS", color: "ROJO", size: 96, parte: 0.1 },
    { frase: 3, texto: "20 MINUTOS TARDE", color: "AMARILLO", size: 84, parte: 0.45 },
    { frase: 5, texto: "$7.000 MILLONES", color: "VERDE", size: 90, parte: 0.2 },
    { frase: 7, texto: "TODOS A SALVO", color: "VERDE", size: 96, parte: 0.1 },
    { frase: 13, texto: "$170 MILLONES", color: "VERDE", size: 100, parte: 0.45 },
    { frase: 14, texto: "NUNCA COBRÓ", color: "ROJO", size: 100, parte: 0.2 },
  ],
  remate: { frase: 15, pregunta: "¿Deuda o robo que salió mal?", fondo: "i18.jpg" },
};
