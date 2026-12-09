export interface ComicPanel { src: string; w: number; h: number }
export interface Comic { title: string; page: string; panels: ComicPanel[] }

/** Páginas de HQ recortadas em quadrinhos (ordem de leitura). */
export const COMICS: Record<string, Comic> = {
  mitos: {
    title: 'Mitos e verdades da DM1',
    page: '/comics/mitos-e-verdades.jpg',
    panels: [
      { src: '/comics/mitos-e-verdades/01.jpg', w: 713, h: 236 },
      { src: '/comics/mitos-e-verdades/02.jpg', w: 354, h: 237 },
      { src: '/comics/mitos-e-verdades/03.jpg', w: 354, h: 237 },
      { src: '/comics/mitos-e-verdades/04.jpg', w: 713, h: 230 },
      { src: '/comics/mitos-e-verdades/05.jpg', w: 382, h: 252 },
      { src: '/comics/mitos-e-verdades/06.jpg', w: 326, h: 252 },
    ],
  },
  suprimento: {
    title: 'O suprimento externo',
    page: '/comics/suprimento-externo.jpg',
    panels: [
      { src: '/comics/suprimento-externo/01.jpg', w: 642, h: 277 },
      { src: '/comics/suprimento-externo/02.jpg', w: 337, h: 275 },
      { src: '/comics/suprimento-externo/03.jpg', w: 298, h: 275 },
      { src: '/comics/suprimento-externo/04.jpg', w: 640, h: 178 },
      { src: '/comics/suprimento-externo/05.jpg', w: 314, h: 223 },
      { src: '/comics/suprimento-externo/06.jpg', w: 325, h: 223 },
    ],
  },
  conservacao: {
    title: 'O segredo da conservação',
    page: '/comics/conservacao.jpg',
    panels: [
      { src: '/comics/conservacao/01.jpg', w: 638, h: 268 },
      { src: '/comics/conservacao/02.jpg', w: 316, h: 250 },
      { src: '/comics/conservacao/03.jpg', w: 317, h: 250 },
      { src: '/comics/conservacao/04.jpg', w: 638, h: 183 },
      { src: '/comics/conservacao/05.jpg', w: 316, h: 261 },
      { src: '/comics/conservacao/06.jpg', w: 317, h: 261 },
    ],
  },
  hipoglicemia: {
    title: 'Hipoglicemia',
    page: '/comics/hipoglicemia.jpg',
    panels: [
      { src: '/comics/hipoglicemia/01.jpg', w: 717, h: 274 },
      { src: '/comics/hipoglicemia/02.jpg', w: 355, h: 228 },
      { src: '/comics/hipoglicemia/03.jpg', w: 355, h: 228 },
      { src: '/comics/hipoglicemia/04.jpg', w: 355, h: 227 },
      { src: '/comics/hipoglicemia/05.jpg', w: 355, h: 227 },
      { src: '/comics/hipoglicemia/06.jpg', w: 715, h: 227 },
    ],
  },
  hiperglicemia: {
    title: 'Hiperglicemia',
    page: '/comics/hiperglicemia.jpg',
    panels: [
      { src: '/comics/hiperglicemia/01.jpg', w: 717, h: 248 },
      { src: '/comics/hiperglicemia/02.jpg', w: 355, h: 205 },
      { src: '/comics/hiperglicemia/03.jpg', w: 356, h: 205 },
      { src: '/comics/hiperglicemia/04.jpg', w: 716, h: 134 },
      { src: '/comics/hiperglicemia/05.jpg', w: 355, h: 207 },
      { src: '/comics/hiperglicemia/06.jpg', w: 356, h: 207 },
      { src: '/comics/hiperglicemia/07.jpg', w: 716, h: 160 },
    ],
  },
  desmaio: {
    title: 'Desmaio',
    page: '/comics/desmaio.jpg',
    panels: [
      { src: '/comics/desmaio/01.jpg', w: 716, h: 279 },
      { src: '/comics/desmaio/02.jpg', w: 369, h: 258 },
      { src: '/comics/desmaio/03.jpg', w: 341, h: 258 },
      { src: '/comics/desmaio/04.jpg', w: 355, h: 209 },
      { src: '/comics/desmaio/05.jpg', w: 355, h: 209 },
      { src: '/comics/desmaio/06.jpg', w: 715, h: 207 },
    ],
  },
  bolus: {
    title: 'A matemática do bólus',
    page: '/comics/matematica-do-bolus.jpg',
    panels: [
      { src: '/comics/matematica-do-bolus/01.jpg', w: 717, h: 274 },
      { src: '/comics/matematica-do-bolus/02.jpg', w: 355, h: 228 },
      { src: '/comics/matematica-do-bolus/03.jpg', w: 355, h: 228 },
      { src: '/comics/matematica-do-bolus/04.jpg', w: 355, h: 227 },
      { src: '/comics/matematica-do-bolus/05.jpg', w: 355, h: 227 },
      { src: '/comics/matematica-do-bolus/06.jpg', w: 715, h: 227 },
    ],
  },
};
