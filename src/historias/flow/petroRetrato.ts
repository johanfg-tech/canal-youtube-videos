import { HistoriaFlow } from "../../compositions/FlowHistoria";
import guion from "../../../guiones/historias/petroRetrato.json";

// Noticia 27-28 nov 2026: retiran el retrato oficial de Petro (75 M COP) de la galería de expresidentes.
// Fuentes: Infobae 4 ago y 27 nov 2026, KienyKe (costos de retratos), Publimetro 28 nov.
export const petroRetrato: HistoriaFlow = {
  id: "petro-retrato",
  carpeta: "flow-petro",
  guion,
  planos: [
    { frase: 0, src: "billetes.jpg" },
    { frase: 1, src: "clavo.jpg" },
    { frase: 2, src: "pintor.jpg" },
    { frase: 3, src: "cortina.jpg" },
    { frase: 4, src: "tenis.jpg" },
    { frase: 10, src: "corredor.jpg" },
    { frase: 11, src: "indignado.jpg" },
    { frase: 11, parte: 0.5, src: "operarios.jpg" },
    { frase: 12, src: "periodista.jpg" },
    { frase: 13, src: "telefono.jpg" },
    { frase: 14, src: "bodega.jpg" },
    { frase: 14, parte: 0.5, src: "balanza.jpg" },
    { frase: 15, src: "mazo.jpg" },
  ],
  etiquetas: [
    { frase: 0, texto: "$75.000.000", size: 120, parte: 0.15 },
    { frase: 1, texto: "DESAPARECIÓ", color: "ROJO", size: 110, parte: 0.3 },
    { frase: 3, texto: "3 DE AGOSTO", size: 100, parte: 0.2 },
    { frase: 10, texto: "CASA DE NARIÑO", size: 90, parte: 0.3 },
    { frase: 11, texto: "NIETO Y MELO TAMBIÉN", color: "ROJO", size: 76, parte: 0.55 },
    { frase: 12, texto: "SEGÚN UN PERIODISTA", size: 76, parte: 0.2 },
    { frase: 14, texto: "SIN EXPLICACIÓN OFICIAL", color: "NARANJA", size: 72, parte: 0.2 },
  ],
  grafico: {
    desde: 5,
    hasta: 9,
    fondo: "marcos.jpg",
    titulo: "Costo de cada retrato oficial",
    tipo: "barras",
    puntos: [
      { etiqueta: "Uribe", v: 18.5, texto: "$18 M" },
      { etiqueta: "Santos", v: 23.3, texto: "$23 M" },
      { etiqueta: "Duque", v: 52, texto: "$52 M" },
      { etiqueta: "Petro", v: 75, texto: "$75 M" },
    ],
    nota: "Millones de pesos colombianos, sin ajustar por inflación",
    colorFinal: "ROJO",
  },
  remate: { frase: 16, pregunta: "¿Debe volver el cuadro a la pared?", fondo: "foco.jpg" },
};
