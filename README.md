# Портфолио Екатерины Постой

Сайт на React, TypeScript и Vite: главная страница с интерактивным таймлайном и пять отдельных страниц проектов. «Логобук» и «Гайдлайн» наполнены материалами авторских PDF; остальные три кейса подготовлены для дальнейшей вёрстки.

## Сайт

https://katpostoi.github.io/task_1_portfolio/

Публикация через GitHub Actions при push в main. Сборка dist создаётся в workflow и не коммитится. Настройки Pages: Source → GitHub Actions. Подробности и локальная проверка размещения — в [web_site/README.md](web_site/README.md#github-pages).

## Запуск разработки

Основной способ — Docker:

~~~bash
cd web_site
docker compose -f docker-compose.dev.yaml up --build -d
~~~

Сайт: http://localhost:5173/. Изменения исходников подхватываются автоматически. При старте контейнер устанавливает зависимости из lock-файла.

Локальный запуск без Docker:

~~~bash
cd web_site
npm ci
npm run dev
~~~

Выберите один способ запуска на порту 5173.

## Проверки

Из web_site/:

~~~bash
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
~~~

Браузерные тесты запускаются на хосте и проверяют свежую production-сборку через отдельный preview на порту 4174.

## Структура и документация

- web_site/ — приложение, Docker-сценарии и проверки.
- [web_site/README.md](web_site/README.md) — устройство кода, маршруты и добавление кейсов.
- [SKILL.md](SKILL.md) — устойчивые соглашения проекта.
- [specs/README.md](specs/README.md) — локальные планы, ревью и материалы. Каталог исключён из Git и может отсутствовать в другом клоне.
