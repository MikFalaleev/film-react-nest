Film!
Сервис бронирования билетов в кинотеатр.

[Открыть приложение Film!](https://film-mik202.duckdns.org)
Проверить API https://film-mik202.duckdns.org/api/afisha/films

Фронтенд: React и Vite.
Бэкенд: NestJS, TypeORM и PostgreSQL.

Фильмы хранятся в таблице films, сеансы — в schedules.
Один фильм связан с несколькими сеансами.
Занятые места сохраняются в поле taken соответствующего сеанса.
Подготовка
Для контейнерного запуска понадобятся Docker и Docker Compose. Для режима разработки также нужны Node.js и npm.

Из корня проекта создайте файлы настроек из шаблонов, если этих файлов ещё нет.
cp .env.example .env
cp backend/.env.example backend/.env
В корневом .env задайте свой PGADMIN_DEFAULT_PASSWORD.
Для режима разработки также создайте frontend/.env.
cp frontend/.env.example frontend/.env
Пример настроек бэкенда:
DATABASE_DRIVER=postgres
DATABASE_URL=postgres://127.0.0.1:5433/prac
DATABASE_USERNAME=prac
DATABASE_PASSWORD=prac
PORT=3101
DEBUG=
Пример настроек фронтенда:
VITE_API_URL=http://127.0.0.1:3101/api/afisha
VITE_CDN_URL=http://127.0.0.1:3101/content/afisha
База данных
Запустите PostgreSQL:
docker compose up -d --wait postgres
При первом запуске создайте пользователя, базу и таблицы:
docker exec -i postgres_container psql -v ON_ERROR_STOP=1 -U postgres -d postgres < backend/test/prac.init.sql
Загрузите тестовые данные:
docker exec -i postgres_container psql -v ON_ERROR_STOP=1 -U prac -d prac < backend/test/prac.films.sql
docker exec -i postgres_container psql -v ON_ERROR_STOP=1 -U prac -d prac < backend/test/prac.shedules.sql
Инициализация и импорт выполняются один раз для новой базы.
Данные PostgreSQL сохраняются в Docker volume. После импорта в базе будет 6 фильмов и 54 сеанса.
Запуск в Docker
После инициализации базы выполните из корня проекта:
docker compose up -d --build
Откройте http://localhost. Nginx отдаёт фронтенд и проксирует запросы к API и постерам. pgAdmin доступен локально по адресу http://127.0.0.1:8080. Для входа используйте данные из корневого .env.

Чтобы проверить каталог:
curl -fsS http://localhost/api/afisha/films
Режим разработки
После инициализации базы установите зависимости из корня проекта:
npm ci --prefix backend
npm ci --prefix frontend
Для запуска в этом режиме достаточно контейнера PostgreSQL. Если запущен весь стек, остановите сервисы приложения командой docker compose stop nginx backend.

В первом терминале:
cd backend
npm run start:dev
Во втором терминале, начиная из корня проекта:
cd frontend
npm run dev
Откройте адрес, который Vite выведет в строке Local.
Обычно это http://localhost:5173.
Проверки
Из корня проекта после установки зависимостей:
npm test --prefix backend -- --runInBand
npm run lint --prefix backend
npm run build --prefix backend
npm run lint --prefix frontend
npm run build --prefix frontend
Развёртывание
Workflow [Publish Docker images](.github/workflows/publish-images.yml) запускается при пуше в feat/deploy и публикует три образа для linux/amd64: film-frontend, film-backend и film-nginx в GHCR. Демо развёрнуто на виртуальной машине Yandex Cloud через Docker Compose. На сервере используются опубликованные образы и отдельные настройки подключения к PostgreSQL.
API
- GET /api/afisha/films — список фильмов.
- GET /api/afisha/films/:id/schedule — расписание фильма.
- POST /api/afisha/order — бронирование билетов.
- GET /content/afisha/* — статические изображения.
Описание API находится в film.yml.
Коллекция Postman находится в film.postman.json.
