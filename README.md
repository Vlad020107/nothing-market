\# NOTHING™ Store



<div align="center">



\*\*Интерфейс магазина, в котором продаётся абсолютно ничего.\*\*



Минималистичный e-commerce-проект с каталогом товаров, фильтрами, корзиной и оформлением заказа.



\[Каталог](#-возможности) · \[Запуск](#-локальный-запуск) · \[API](#-api) · \[Деплой](#-деплой)



</div>



\---



\## О проекте



NOTHING™ Store — учебный full-stack проект с концепцией шуточного магазина. Пользователь может просматривать каталог «несуществующих» товаров, фильтровать их по категориям, добавлять позиции в корзину и оформлять заказ.



Проект состоит из статического frontend-интерфейса и backend API на Django.



\## Возможности



\- Каталог товаров с загрузкой данных из API.

\- Фильтрация по категориям: классика, премиум и подарки.

\- Добавление товаров в корзину.

\- Изменение содержимого корзины и удаление товаров.

\- Расчёт количества позиций и общей стоимости.

\- Оформление заказа с именем и email покупателя.

\- Django Admin для управления товарами.

\- CORS-настройка для локального frontend и backend.

\- Адаптивный минималистичный интерфейс.



\## Стек



| Часть | Технологии |

|---|---|

| Frontend | HTML, CSS, JavaScript |

| Backend | Python, Django, Uvicorn |

| Database | SQLite для разработки |

| Admin | Django Admin |

| Deployment | Render или другой PaaS-сервис |



\## Структура проекта



```text

nothing-market/

├── backend/

│   ├── config/

│   ├── shop/

│   ├── manage.py

│   ├── db.sqlite3

│   └── requirements.txt

├── frontend/

│   ├── nothing\_store.html

│   ├── app.js

│   └── style.css

├── .gitignore

├── LICENSE

└── README.md

```



> `db.sqlite3` показан в структуре только для ориентира. Файл базы не следует публиковать в репозитории.



\## Локальный запуск



\### 1. Клонирование



```bash

git clone git@github.com:Vlad020107/nothing-market.git

cd nothing-market

```



\### 2. Создание виртуального окружения



Windows PowerShell:



```powershell

cd backend

python -m venv .venv

.\\.venv\\Scripts\\activate

pip install -r requirements.txt

```



\### 3. Подготовка базы



```powershell

python manage.py migrate

```



При необходимости создай администратора:



```powershell

python manage.py createsuperuser

```



\### 4. Запуск backend



В первом окне PowerShell:



```powershell

cd backend

python -m uvicorn config.asgi:application --reload --port 8001

```



API будет доступен по адресу:



```text

http://127.0.0.1:8001/api/products

```



Админка Django:



```text

http://127.0.0.1:8000/admin/

```



Для запуска админки отдельным стандартным Django-сервером используй второе backend-окно:



```powershell

cd backend

python manage.py runserver 8000

```



\### 5. Запуск frontend



Во втором или третьем окне PowerShell:



```powershell

cd frontend

python -m http.server 5500

```



Открой магазин в браузере:



```text

http://127.0.0.1:5500/nothing\_store.html

```



В `frontend/app.js` для локальной разработки должен быть указан адрес:



```javascript

const API\_URL = "http://127.0.0.1:8001/api";

```



\## API



\### Получить товары



```http

GET /api/products

```



Пример ответа:



```json

\[

&#x20; {

&#x20;   "id": 1,

&#x20;   "name": "Банка воздуха",

&#x20;   "description": "Свежий воздух без добавок и примесей.",

&#x20;   "price": 9.0,

&#x20;   "category": "classic"

&#x20; }

]

```



\### Создать заказ



```http

POST /api/orders

Content-Type: application/json

```



Тело запроса:



```json

{

&#x20; "customer\_name": "Vladislav",

&#x20; "email": "example@email.com",

&#x20; "items": \[

&#x20;   {

&#x20;     "product\_id": 1,

&#x20;     "quantity": 2

&#x20;   }

&#x20; ]

}

```



\## Категории товаров



Для корректной работы фильтров используй значения:



```text

classic

premium

gift

```



В интерфейсе они отображаются как:



\- `classic` — Классика.

\- `premium` — Премиум.

\- `gift` — Подарки.



\## Деплой



Для публикации проекта:



1\. Загрузить код в GitHub.

2\. Развернуть backend как Web Service.

3\. Подключить PostgreSQL для production-базы.

4\. Добавить переменные окружения: `SECRET\_KEY`, `DEBUG`, `DATABASE\_URL`.

5\. Заменить локальный `API\_URL` во frontend на публичный адрес backend.

6\. Развернуть папку `frontend` как Static Site.

7\. Добавить production-домен frontend в `CORS\_ALLOWED\_ORIGINS`.



Локальный адрес `127.0.0.1` после деплоя использовать нельзя: он указывает на компьютер пользователя.



\## Лицензия



Проект распространяется под лицензией \[MIT](LICENSE). Лицензия разрешает использовать, изменять и распространять код при сохранении уведомления об авторских правах и текста лицензии.



\## Автор



\*\*Vladislav\*\*



GitHub: \[@Vlad020107](https://github.com/Vlad020107)



