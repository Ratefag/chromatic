# Prism Pocket

Эмулятор карманных цветных игр в нарисованной приставке Prism Pocket для launcher-виджета omalauncher. Открывается как веб-страница во весь экран: приставка нарисована векторно, игра идёт прямо в её экране, а управление идёт касаниями по нарисованным D-pad, A/B, Select и Start.

Страница не содержит и не скачивает игры: в библиотеку добавляются только свои файлы `.gb` и `.gbc`.

## Что умеет

- Свои игры: в обычном браузере кнопка «Открыть игру» открывает системный выбор файлов (`.gb` и `.gbc`), также файлы можно перетащить на экран приставки. Файлы и список библиотеки хранятся в IndexedDB на устройстве, игру можно убрать из библиотеки кнопкой «×».
- В виджете omalauncher встроенный Browser не умеет открывать системный выбор файлов. Поэтому кнопка «Открыть игру» в виджете ставит странице заголовок `prism-pick-…`; виджет ловит его через `onTitle` и запускает `tools/prism-pocket-add`. Пользователь выбирает `.gb`/`.gbc` в проводнике Android, файл шифруется AES-256-CBC и загружается в секретный gist, а виджет получает ссылку, ключ и имя из `~/.cache/prism-pocket/import.json`, страница скачивает и расшифровывает игру в браузере и сразу её запускает. Отдельное приложение не нужно.
- Интерфейс на английском, французском, русском, немецком и турецком языках: язык выбирается по языку телефона, а кнопкой с кодом языка в библиотеке переключается по кругу и запоминается.
- Сохранения (батарейные) хранятся в IndexedDB по ключу ROM-файла и подхватываются при следующем запуске.
- При открытии страница сама продолжает последнюю игру, если её файл уже есть в библиотеке.
- Тап по экрану открывает паузу: «Продолжить», «Библиотека», «Сброс игры», «Звук».
- Мультитач: можно держать D-pad и одновременно жать A/B/Select/Start.
- Боковая кнопка на корпусе работает как «Назад»: в игре выходит в библиотеку, в паузе возвращает в игру, на экране ошибки возвращает в библиотеку, а из библиотеки возвращает на домашний экран лаунчера.
- Клавиатура: стрелки, `X`/`S` — A, `Z`/`A` — B, `Enter` — Start, `Backspace`/`Shift` — Select, `Esc` — пауза.
- Вкладка «Скачать игры» в библиотеке: кликабельные ссылки на легальные бесплатные источники игр.
- В библиотеке и меню паузы кнопки эмулятора тоже работают: D-pad выбирает пункт, A/Start подтверждает, B/Select возвращает/продолжает игру.

## Где легально скачать игры

Prism Pocket не содержит игр и не скачивает их сам: в библиотеку добавляются только свои файлы `.gb` и `.gbc`. Бесплатные игры можно легально взять у авторов и в каталогах homebrew:

- [Homebrew Hub](https://hh.gbdev.io/) — каталог homebrew для Game Boy, Game Boy Color и GBA;
- [itch.io — бесплатные Game Boy ROM](https://itch.io/games/free/tag-game-boy-rom) — страницы авторов, часто «name your own price»;
- [PDRoms](https://pdroms.de/) — homebrew и public domain ROM'ы;
- [Futurum Academy — бесплатный пробный урок](https://futurumacademy.com/free-trial-class/?utm_source=chatgpt&utm_medium=paid&utm_campaign=futurum_sg_trial&utm_content=ad_9db4158d63dc819f9042029750a57e12&%6Fppref=gAAAAABrMUPH1iJ0uEOVExo6zmyzJQsaDaD77z6wrUBcss_J4LztJVsMf48YVGUG1KR9Nyc0RcMBfQhmxjhlWBZhry-SXiS25zpUdi-oxe4kNFFC6ns9leUw&olref=gAAAAABrMUPH-RAAWUj_fyccWbAIio8TtSEHa1hL9TmVnPSZ_wTkkaBuN9OgkDlLxMV3hd0m8ko8kTRlHqTZL1U5DUr2gdtkdPEWrQGh-qBUAEnAUBFxyoTxwzapDqJRlY71ENfr5B-moDgLDIF8zag5xz0_gByXJQw).

Коммерческие ROM'ы, «abandonware» и образы игр, которые правообладатель не разрешал распространять бесплатно, скачивать нельзя.

## Запуск локально

```
python3 -m http.server 8765
```

и открыть `http://127.0.0.1:8765/`.

Страница опубликована на GitHub Pages: <https://ratefag.github.io/prism-pocket/>.

## Файлы

- `index.html`, `style.css`, `app.js` — интерфейс, вёрстка и логика эмулятора.
- `skin.webp` — нарисованный скин приставки Prism Pocket с прозрачным экраном (1240×2040); исходник — `skin.svg`.
- `pressstart2p.ttf` — пиксельный шрифт Press Start 2P (SIL Open Font License).
- `favicon.svg` — иконка.
- `vendor/c-boy.js` — ядро эмуляции из `@c-boy-please/c-boy` 1.1.0 (GPL-2.0-only, см. `vendor/LICENSE.c-boy` и `vendor/THIRD_PARTY_NOTICES.c-boy`). В конец бандла добавлен экспорт `GbCore`, `romKey`, `romTitle`, чтобы использовать ядро со своим интерфейсом и управлением.
- `owl/prism-pocket-widget.owl` — виджет для домашнего экрана omalauncher со встроенным Browser на странице Prism Pocket; принимает добавленные игры через `import.json`.
- `owl/prism-pocket-face.owl` — face для omalauncher, открывающий страницу во весь экран.
- `tools/prism-pocket-add` — скрипт импорта для виджета: `omalauncher pick`, шифрование, secret gist, `~/.cache/prism-pocket/import.json`.

## Публикация

Репозиторий: `Ratefag/prism-pocket`, GitHub Pages из ветки `main`, корень репозитория.

## Лицензии

Код страницы — MIT. `vendor/c-boy.js` распространяется под GPL-2.0-only; исходники и патч экспорта — в `vendor/`. Шрифт Press Start 2P — OFL-1.1.
