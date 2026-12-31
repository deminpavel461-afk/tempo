# Локальное Docker-окружение

Локально сайт и Mailpit уже поднимаются Docker Desktop на машине
разработчика. Compose-файлы лежат **уровнем выше** корня проекта и в git
этого репозитория не входят.

Фактическое окружение:

| Что | Значение |
|---|---|
| Compose-проект | `tempo` |
| Каталог compose | `D:\Вайбкодинг_проекты\Docker\Tempo` |
| Сервис / контейнер сайта | `webserver` / `tempo-webserver` |
| Порт сайта | `8082:80` → `http://localhost:8082/` |
| Сервис / контейнер почты | `mailpit` / `mailpit` |
| Порт Mailpit UI | `8032:8025` → `http://localhost:8032/` |

В `../.env` заданы `HOST_PORT=8082` и `MAILPIT_UI_PORT=8032`.
Числовые адреса также записаны в `CLAUDE.md` и `AGENTS.md`. Если `.env`
и эти файлы расходятся, верен `../.env`.

Имена контейнеров здесь фактические: сайт — `tempo-webserver`, почта —
`mailpit`. Проверка: `docker ps`.

## Почта

SMTP из контейнера сайта: хост `mailpit`, порт `1025`, без шифрования
и логина. Подробности — `.docs/integrations/smtp.md`.

Команды Composer внутри сайта:

```bash
docker compose exec webserver composer install
```

Запускать из каталога с `docker-compose.yml`.
