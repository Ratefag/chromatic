# vendor/c-boy.js

`c-boy.js` взят из npm-пакета `@c-boy-please/c-boy@1.1.0` (файл `dist/c-boy.js`), автор — C-Boy-Please, лицензия GPL-2.0-only. Вместе с бандлом идут `LICENSE.c-boy` и `THIRD_PARTY_NOTICES.c-boy` из того же пакета.

Единственное изменение: в конец файла добавлен экспорт `GbCore`, `romKey` и `romTitle` (класс ядра `fA` и функции `Be`/`UA`), чтобы страница могла рисовать игру в собственном экране и использовать собственные сенсорные зоны вместо `<game-boy>`.

Было:

```js
export {
  g as Button,
  hA as ELEMENT_NAME,
  rt as GameBoyElement,
  FA as LINK_PROTOCOL,
  at as mount
};
```

Стало:

```js
export {
  g as Button,
  hA as ELEMENT_NAME,
  rt as GameBoyElement,
  FA as LINK_PROTOCOL,
  at as mount,
  fA as GbCore,
  Be as romKey,
  UA as romTitle
};
```

Исходники библиотеки: <https://github.com/C-Boy-Please/c-boy>.
