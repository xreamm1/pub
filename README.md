# PUB

[Открыть библиотеку](https://xreamm1.github.io/pub/) · [Исходный список](https://xreamm1.github.io/log/)

12 проектов xreamm1 в одной вкладке. Нажми / для поиска, звезду для добавления в избранное. Кнопка «Библиотека» возвращает в меню. Повторный запуск открывает текущий сеанс.

| Проект | Возможности | Интеграция |
| --- | --- | --- |
| [WebCraft](https://xreamm1.github.io/webcraft/) | Minecraft: Java Edition 26.3 в браузере | Клиент и ресурсы с WebCraft CDN, запуск внутри PUB |
| [Baseplate](https://github.com/xreamm1/ascii) | Мир из символов, 3D и сетевые лобби | Локальный документ |
| [Шахматы и шашки](https://github.com/xreamm1/chess) | Партии с ботом и друзьями | Локальный документ, полная модель Stockfish с исходного сайта |
| [Blender Real](https://github.com/xreamm1/blender-real) | Редактор 3D | Загрузчик с GitHub Pages |
| [Undertale](https://github.com/xreamm1/undertale-web) | Браузерная версия | Загрузчик с GitHub Pages |
| [CipherLab](https://github.com/xreamm1/cipherlab) | Кодировки, хеши, словари | Модуль и Web Worker |
| [The Browsing of Isaac](https://github.com/xreamm1/the-browsing-of-isaac) | Основной адрес | Загрузчик с GitHub Pages |
| [Speedpaint](https://github.com/xreamm1/speedpaint) | Анимация по фото и экспорт | Модуль и Web Worker |
| [Isaac Alt](https://github.com/xreamm1/browsing-of-isaac-alt-site) | Второй адрес того же проекта | Загрузчик с GitHub Pages |
| [Chameleon](https://github.com/xreamm1/chameleon) | Стикеры для светлой и тёмной тем | Модуль |
| [Super Meat Boy](https://github.com/xreamm1/super-meat-boy-web) | Платформер в Boxedwine | Загрузчик с GitHub Pages |
| [Draw](https://github.com/xreamm1/draw) | Совместное рисование | Локальный документ |

## Как устроен PUB

Оболочка на JavaScript показывает снимки исходных сайтов и создаёт пиксельные текстуры через Canvas и матрицу Байера 4×4. Модули работают в Shadow DOM. Приложения с глобальными обработчиками документа, собственным Canvas или WASM получают отдельный iframe. Service Worker в пределах /pub/ обеспечивает заголовки изоляции и маршрутизацию runtime/ к пяти исходным сайтам. При первом открытии возможна однократная перезагрузка для активации изоляции. Ресурсы этих сайтов остаются у их владельцев и загружаются по мере запуска. Нужен современный браузер с Service Worker. Blender требует совместимого GPU и достаточной памяти.

Избранное и история хранятся в localStorage. Для игр действуют их собственные механизмы сохранения. В памяти остаётся один изолированный проект. Перед его заменой подтверди закрытие, предварительно сохранив работу. Фоновая сеть, таймеры и отдельные потоки движков могут продолжать работу. Для сетевых режимов необходимы исходные сервисы Firebase. Доступность CDN влияет на запуск.

## Разработка

Из папки, содержащей pub, выполни `python -m http.server 8099 --bind 127.0.0.1` и открой http://127.0.0.1:8099/pub/. Для сборки используй Node.js 22 и `node build.mjs` из pub. Каталог dist публикуется через GitHub Actions при обновлении main. В настройках Pages выбери GitHub Actions.

Лицензии и уведомления зависимостей сохранены в apps и исходных репозиториях. Права на сторонние игры и их данные принадлежат правообладателям.
