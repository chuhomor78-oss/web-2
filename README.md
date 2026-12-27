# Web-программирование · II семестр

Зайцев Д. Д. · БИС221з

Девять практических работ, 81 упражнение. Нумерация сохранена по исходным заданиям. В работе по Fastify выполнены № 1–5 и 13–15.

| Работа | Упражнения | Тесты пройдены |
|---|---:|---:|
| [1. React](01-js-react-tasks/) | 19 | 39 |
| [2. React Hooks](02-js-react-hooks-tasks/) | 6 | 6 |
| [3. Redux Toolkit](03-js-redux-toolkit-tasks/) | 10 | 12 |
| [4. HTTP API](04-http-api-tasks/) | 7 | 10 |
| [5. JavaScript и PostgreSQL](05-js-sql-tasks/) | 4 | 5 |
| [6. Fastify](06-fastify-intro-task/) | 8 | 16 |
| [7. Python и PostgreSQL](07-python-sql-tasks/) | 6 | 6 |
| [8. SQLAlchemy](08-sqlalchemy-tasks/) | 8 | 13 |
| [9. FastAPI](09-fastapi-intro-tasks/) | 13 | 45 |
| **Итого** | **81** | **152** |

## Как проверить

Выберите упражнение и откройте терминал в его папке. Условия находятся в TASK.md. Для просмотра всех условий можно открыть index.html в браузере после распаковки архива.

- Для JavaScript установите зависимости командой `npm install`, затем запустите `npm test`. Для браузерных тестов в 02/5, 02/6 и 06/15 предварительно выполните `npx playwright install chromium`.
- Для HTTP API нужны curl и HTTPie. В Windows команды из файлов удобнее выполнять через WSL.
- Для Python используйте `uv sync` и `uv run pytest`.
- Для работ 05, 07 и 08 используйте отдельные учебные базы PostgreSQL. Инструкции приведены в README.md каждой работы. Тесты пересоздают таблицы. Запускайте упражнения последовательно. В SQLAlchemy для № 1–3 можно скопировать .env.example в .env. В примерах используются только данные для локальной учебной базы.
- Проверка выполнена в Linux с общими зависимостями для JavaScript, PostgreSQL 16 и Chromium. Проекты устанавливаются по отдельности. Для запуска приложений смотрите README.md и package.json в папках упражнений.

## Условия и решения

### 1. React

- [№ 1](01-js-react-tasks/1/TASK.md) — [src/Card.jsx](01-js-react-tasks/1/src/Card.jsx) · [src/index.jsx](01-js-react-tasks/1/src/index.jsx)
- [№ 2](01-js-react-tasks/2/TASK.md) — [src/Card.jsx](01-js-react-tasks/2/src/Card.jsx)
- [№ 3](01-js-react-tasks/3/TASK.md) — [src/Card.jsx](01-js-react-tasks/3/src/Card.jsx)
- [№ 4](01-js-react-tasks/4/TASK.md) — [src/DefinitionsList.jsx](01-js-react-tasks/4/src/DefinitionsList.jsx)
- [№ 5](01-js-react-tasks/5/TASK.md) — [src/Progress.jsx](01-js-react-tasks/5/src/Progress.jsx)
- [№ 6](01-js-react-tasks/6/TASK.md) — [src/Alert.jsx](01-js-react-tasks/6/src/Alert.jsx)
- [№ 7](01-js-react-tasks/7/TASK.md) — [src/ListGroup.jsx](01-js-react-tasks/7/src/ListGroup.jsx)
- [№ 8](01-js-react-tasks/8/TASK.md) — [src/BtnGroup.jsx](01-js-react-tasks/8/src/BtnGroup.jsx)
- [№ 9](01-js-react-tasks/9/TASK.md) — [src/Carousel.jsx](01-js-react-tasks/9/src/Carousel.jsx)
- [№ 10](01-js-react-tasks/10/TASK.md) — [src/Collapse.jsx](01-js-react-tasks/10/src/Collapse.jsx)
- [№ 11](01-js-react-tasks/11/TASK.md) — [src/MyForm.jsx](01-js-react-tasks/11/src/MyForm.jsx)
- [№ 12](01-js-react-tasks/12/TASK.md) — [src/Component.jsx](01-js-react-tasks/12/src/Component.jsx)
- [№ 13](01-js-react-tasks/13/TASK.md) — [src/Item.jsx](01-js-react-tasks/13/src/Item.jsx) · [src/TodoBox.jsx](01-js-react-tasks/13/src/TodoBox.jsx)
- [№ 14](01-js-react-tasks/14/TASK.md) — [src/Card.jsx](01-js-react-tasks/14/src/Card.jsx)
- [№ 15](01-js-react-tasks/15/TASK.md) — [src/App.jsx](01-js-react-tasks/15/src/App.jsx) · [src/Home.jsx](01-js-react-tasks/15/src/Home.jsx) · [src/Profile.jsx](01-js-react-tasks/15/src/Profile.jsx) · [src/ThemeSwitcher.jsx](01-js-react-tasks/15/src/ThemeSwitcher.jsx)
- [№ 16](01-js-react-tasks/16/TASK.md) — [src/Modal.jsx](01-js-react-tasks/16/src/Modal.jsx)
- [№ 17](01-js-react-tasks/17/TASK.md) — [src/Autocomplete.jsx](01-js-react-tasks/17/src/Autocomplete.jsx)
- [№ 18](01-js-react-tasks/18/TASK.md) — [src/Item.jsx](01-js-react-tasks/18/src/Item.jsx) · [src/TodoBox.jsx](01-js-react-tasks/18/src/TodoBox.jsx)
- [№ 19](01-js-react-tasks/19/TASK.md) — [src/MarkdownEditor.jsx](01-js-react-tasks/19/src/MarkdownEditor.jsx)

### 2. React Hooks

- [№ 1](02-js-react-hooks-tasks/1/TASK.md) — [src/BtnGroup.jsx](02-js-react-hooks-tasks/1/src/BtnGroup.jsx)
- [№ 2](02-js-react-hooks-tasks/2/TASK.md) — [src/Products.jsx](02-js-react-hooks-tasks/2/src/Products.jsx)
- [№ 3](02-js-react-hooks-tasks/3/TASK.md) — [src/App.jsx](02-js-react-hooks-tasks/3/src/App.jsx) · [src/Home.jsx](02-js-react-hooks-tasks/3/src/Home.jsx) · [src/Profile.jsx](02-js-react-hooks-tasks/3/src/Profile.jsx) · [src/ThemeSwitcher.jsx](02-js-react-hooks-tasks/3/src/ThemeSwitcher.jsx)
- [№ 4](02-js-react-hooks-tasks/4/TASK.md) — [src/MarkdownEditor.jsx](02-js-react-hooks-tasks/4/src/MarkdownEditor.jsx)
- [№ 5](02-js-react-hooks-tasks/5/TASK.md) — [src/App.jsx](02-js-react-hooks-tasks/5/src/App.jsx)
- [№ 6](02-js-react-hooks-tasks/6/TASK.md) — [src/App.jsx](02-js-react-hooks-tasks/6/src/App.jsx)

### 3. Redux Toolkit

- [№ 1](03-js-redux-toolkit-tasks/1/TASK.md) — [store.js](03-js-redux-toolkit-tasks/1/store.js)
- [№ 2](03-js-redux-toolkit-tasks/2/TASK.md) — [reducers.js](03-js-redux-toolkit-tasks/2/reducers.js)
- [№ 3](03-js-redux-toolkit-tasks/3/TASK.md) — [src/middlewares.js](03-js-redux-toolkit-tasks/3/src/middlewares.js)
- [№ 4](03-js-redux-toolkit-tasks/4/TASK.md) — [src/slices/index.js](03-js-redux-toolkit-tasks/4/src/slices/index.js) · [src/slices/tasksSlice.js](03-js-redux-toolkit-tasks/4/src/slices/tasksSlice.js)
- [№ 5](03-js-redux-toolkit-tasks/5/TASK.md) — [src/components/App.jsx](03-js-redux-toolkit-tasks/5/src/components/App.jsx) · [src/components/Comment.jsx](03-js-redux-toolkit-tasks/5/src/components/Comment.jsx) · [src/slices/commentsSlice.js](03-js-redux-toolkit-tasks/5/src/slices/commentsSlice.js) · [src/slices/index.js](03-js-redux-toolkit-tasks/5/src/slices/index.js)
- [№ 6](03-js-redux-toolkit-tasks/6/TASK.md) — [src/components/Comment.jsx](03-js-redux-toolkit-tasks/6/src/components/Comment.jsx) · [src/components/Post.jsx](03-js-redux-toolkit-tasks/6/src/components/Post.jsx) · [src/components/Posts.jsx](03-js-redux-toolkit-tasks/6/src/components/Posts.jsx) · [src/slices/commentsSlice.js](03-js-redux-toolkit-tasks/6/src/slices/commentsSlice.js) · [src/slices/postsSlice.js](03-js-redux-toolkit-tasks/6/src/slices/postsSlice.js)
- [№ 7](03-js-redux-toolkit-tasks/7/TASK.md) — [src/slices/commentsSlice.js](03-js-redux-toolkit-tasks/7/src/slices/commentsSlice.js) · [src/slices/index.js](03-js-redux-toolkit-tasks/7/src/slices/index.js) · [src/slices/postsSlice.js](03-js-redux-toolkit-tasks/7/src/slices/postsSlice.js) · [src/slices/usersSlice.js](03-js-redux-toolkit-tasks/7/src/slices/usersSlice.js)
- [№ 8](03-js-redux-toolkit-tasks/8/TASK.md) — [src/slices/commentsSlice.js](03-js-redux-toolkit-tasks/8/src/slices/commentsSlice.js) · [src/slices/postsSlice.js](03-js-redux-toolkit-tasks/8/src/slices/postsSlice.js)
- [№ 9](03-js-redux-toolkit-tasks/9/TASK.md) — [src/components/NewTaskForm.jsx](03-js-redux-toolkit-tasks/9/src/components/NewTaskForm.jsx) · [src/components/Tasks.jsx](03-js-redux-toolkit-tasks/9/src/components/Tasks.jsx) · [src/slices/tasksSlice.js](03-js-redux-toolkit-tasks/9/src/slices/tasksSlice.js)
- [№ 10](03-js-redux-toolkit-tasks/10/TASK.md) — [src/components/TodoBox.jsx](03-js-redux-toolkit-tasks/10/src/components/TodoBox.jsx) · [src/services/index.js](03-js-redux-toolkit-tasks/10/src/services/index.js) · [src/services/tasksApi.js](03-js-redux-toolkit-tasks/10/src/services/tasksApi.js)

### 4. HTTP API

- [№ 1](04-http-api-tasks/1/TASK.md) — [solution](04-http-api-tasks/1/solution)
- [№ 2](04-http-api-tasks/2/TASK.md) — [solution](04-http-api-tasks/2/solution)
- [№ 3](04-http-api-tasks/3/TASK.md) — [solution](04-http-api-tasks/3/solution)
- [№ 4](04-http-api-tasks/4/TASK.md) — [get_users](04-http-api-tasks/4/get_users) · [greet](04-http-api-tasks/4/greet)
- [№ 5](04-http-api-tasks/5/TASK.md) — [solution](04-http-api-tasks/5/solution)
- [№ 6](04-http-api-tasks/6/TASK.md) — [solution](04-http-api-tasks/6/solution)
- [№ 7](04-http-api-tasks/7/TASK.md) — [solution](04-http-api-tasks/7/solution)

### 5. JavaScript и PostgreSQL

- [№ 1](05-js-sql-tasks/1/TASK.md) — [solution.js](05-js-sql-tasks/1/solution.js)
- [№ 2](05-js-sql-tasks/2/TASK.md) — [solution.js](05-js-sql-tasks/2/solution.js)
- [№ 3](05-js-sql-tasks/3/TASK.md) — [solution.js](05-js-sql-tasks/3/solution.js)
- [№ 4](05-js-sql-tasks/4/TASK.md) — [solution.js](05-js-sql-tasks/4/solution.js)

### 6. Fastify

- [№ 1](06-fastify-intro-task/1/TASK.md) — [src/server.js](06-fastify-intro-task/1/src/server.js)
- [№ 2](06-fastify-intro-task/2/TASK.md) — [src/server.js](06-fastify-intro-task/2/src/server.js)
- [№ 3](06-fastify-intro-task/3/TASK.md) — [src/server.js](06-fastify-intro-task/3/src/server.js)
- [№ 4](06-fastify-intro-task/4/TASK.md) — [src/server.js](06-fastify-intro-task/4/src/server.js)
- [№ 5](06-fastify-intro-task/5/TASK.md) — [src/server.js](06-fastify-intro-task/5/src/server.js) · [src/views/users/index.pug](06-fastify-intro-task/5/src/views/users/index.pug) · [src/views/users/show.pug](06-fastify-intro-task/5/src/views/users/show.pug)
- [№ 13](06-fastify-intro-task/13/TASK.md) — [src/server.js](06-fastify-intro-task/13/src/server.js)
- [№ 14](06-fastify-intro-task/14/TASK.md) — [src/routes/users.js](06-fastify-intro-task/14/src/routes/users.js)
- [№ 15](06-fastify-intro-task/15/TASK.md) — [src/routes/sessions.js](06-fastify-intro-task/15/src/routes/sessions.js) · [src/views/index.pug](06-fastify-intro-task/15/src/views/index.pug) · [src/views/sessions/new.pug](06-fastify-intro-task/15/src/views/sessions/new.pug)

### 7. Python и PostgreSQL

- [№ 1](07-python-sql-tasks/1/TASK.md) — [src/solution.py](07-python-sql-tasks/1/src/solution.py)
- [№ 2](07-python-sql-tasks/2/TASK.md) — [src/solution.py](07-python-sql-tasks/2/src/solution.py)
- [№ 3](07-python-sql-tasks/3/TASK.md) — [src/solution.py](07-python-sql-tasks/3/src/solution.py)
- [№ 4](07-python-sql-tasks/4/TASK.md) — [src/solution.py](07-python-sql-tasks/4/src/solution.py)
- [№ 5](07-python-sql-tasks/5/TASK.md) — [src/solution.py](07-python-sql-tasks/5/src/solution.py)
- [№ 6](07-python-sql-tasks/6/TASK.md) — [src/solution.py](07-python-sql-tasks/6/src/solution.py)

### 8. SQLAlchemy

- [№ 1](08-sqlalchemy-tasks/1/TASK.md) — [src/solution.py](08-sqlalchemy-tasks/1/src/solution.py)
- [№ 2](08-sqlalchemy-tasks/2/TASK.md) — [src/solution.py](08-sqlalchemy-tasks/2/src/solution.py)
- [№ 3](08-sqlalchemy-tasks/3/TASK.md) — [src/solution.py](08-sqlalchemy-tasks/3/src/solution.py)
- [№ 4](08-sqlalchemy-tasks/4/TASK.md) — [src/solution.py](08-sqlalchemy-tasks/4/src/solution.py)
- [№ 5](08-sqlalchemy-tasks/5/TASK.md) — [src/solution.py](08-sqlalchemy-tasks/5/src/solution.py)
- [№ 6](08-sqlalchemy-tasks/6/TASK.md) — [src/solution.py](08-sqlalchemy-tasks/6/src/solution.py)
- [№ 7](08-sqlalchemy-tasks/7/TASK.md) — [src/models.py](08-sqlalchemy-tasks/7/src/models.py) · [src/solution.py](08-sqlalchemy-tasks/7/src/solution.py)
- [№ 8](08-sqlalchemy-tasks/8/TASK.md) — [src/solution.py](08-sqlalchemy-tasks/8/src/solution.py)

### 9. FastAPI

- [№ 1](09-fastapi-intro-tasks/1/TASK.md) — [src/main.py](09-fastapi-intro-tasks/1/src/main.py)
- [№ 2](09-fastapi-intro-tasks/2/TASK.md) — [src/main.py](09-fastapi-intro-tasks/2/src/main.py)
- [№ 3](09-fastapi-intro-tasks/3/TASK.md) — [src/main.py](09-fastapi-intro-tasks/3/src/main.py)
- [№ 4](09-fastapi-intro-tasks/4/TASK.md) — [src/main.py](09-fastapi-intro-tasks/4/src/main.py)
- [№ 5](09-fastapi-intro-tasks/5/TASK.md) — [src/main.py](09-fastapi-intro-tasks/5/src/main.py)
- [№ 6](09-fastapi-intro-tasks/6/TASK.md) — [src/main.py](09-fastapi-intro-tasks/6/src/main.py)
- [№ 7](09-fastapi-intro-tasks/7/TASK.md) — [src/main.py](09-fastapi-intro-tasks/7/src/main.py)
- [№ 8](09-fastapi-intro-tasks/8/TASK.md) — [src/main.py](09-fastapi-intro-tasks/8/src/main.py)
- [№ 9](09-fastapi-intro-tasks/9/TASK.md) — [src/main.py](09-fastapi-intro-tasks/9/src/main.py)
- [№ 10](09-fastapi-intro-tasks/10/TASK.md) — [src/main.py](09-fastapi-intro-tasks/10/src/main.py)
- [№ 11](09-fastapi-intro-tasks/11/TASK.md) — [src/main.py](09-fastapi-intro-tasks/11/src/main.py)
- [№ 12](09-fastapi-intro-tasks/12/TASK.md) — [src/main.py](09-fastapi-intro-tasks/12/src/main.py)
- [№ 13](09-fastapi-intro-tasks/13/TASK.md) — [src/main.py](09-fastapi-intro-tasks/13/src/main.py)
