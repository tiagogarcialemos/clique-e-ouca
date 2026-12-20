// Lista de cartões. Para adicionar um item, basta incluir um objeto aqui.
//
// word   -> palavra exibida e falada (obrigatório)
// img    -> emoji usado como imagem
// src    -> (opcional) caminho de uma foto, ex.: "/images/pato.jpg" (arquivo em public/images)
//           Se existir, tem prioridade sobre o emoji.
// audio  -> (opcional) caminho de um áudio gravado, ex.: "/audio/pato.mp3" (arquivo em public/audio)
//           Se existir, toca o arquivo; se não, o navegador fala a palavra.
export const ITEMS = [
  { word: "pato", img: "🦆" },
  { word: "gato", img: "🐱" },
  { word: "cachorro", img: "🐶" },
  { word: "vaca", img: "🐮" },
  { word: "sapo", img: "🐸" },
  { word: "peixe", img: "🐟" },
  { word: "leão", img: "🦁" },
  { word: "coruja", img: "🦉" },
];

// Configurações da voz sintetizada
export const VOICE = {
  lang: "pt-BR",
  rate: 0.8,  // 0.1 (lento) a 10 (rápido)
  pitch: 1.1, // 0 (grave) a 2 (agudo)
};
