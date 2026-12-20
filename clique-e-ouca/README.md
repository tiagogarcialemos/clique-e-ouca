# Clique e ouça

App em React (Vite). O usuário clica em uma figura (ex.: um pato) e a palavra aparece escrita e é falada em português.

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/ para publicar
```

Requer Node.js 18 ou superior.

## Estrutura

```
src/
  data.js              lista de cartões e configuração da voz
  useSpeech.js         hook que toca áudio gravado ou fala a palavra
  App.jsx              tela principal
  components/
    Stage.jsx          figura grande + palavra
    Tile.jsx           cartão clicável
    Picture.jsx        mostra foto ou emoji
  styles.css           cores e layout
public/
  images/              coloque suas fotos aqui
  audio/               coloque seus áudios gravados aqui
```

## Como customizar

**Adicionar um item** — em `src/data.js`:

```js
{ word: "pato", img: "🦆", src: "/images/pato.jpg", audio: "/audio/pato.mp3" }
```

`src` e `audio` são opcionais. Sem `src`, usa o emoji. Sem `audio`, o navegador fala a palavra.

**Ajustar a voz** — em `VOICE` (`src/data.js`): `rate` (velocidade) e `pitch` (tom).

**Mudar o visual** — variáveis de cor no topo de `src/styles.css`.

Observação: as vozes disponíveis dependem do aparelho e do navegador. Para um som idêntico em qualquer lugar, grave os áudios e use o campo `audio`.
