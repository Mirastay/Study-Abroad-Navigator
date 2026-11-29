<!--
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
-->
# Мариам: твоя часть и подготовка к защите

Твоя подтверждённая зона: дизайн, HTML, CSS и адаптивность. В проекте есть рабочая JavaScript-интеграция, чтобы можно было проверить интерфейс целиком. Команде нужно её изучить и согласовать, кто будет дорабатывать и защищать соответствующие части.

## Как открыть

1. Полностью распакуй ZIP. Не запускай index.html внутри архива.
2. В VS Code выбери File → Open Folder и открой папку проекта.
3. Правой кнопкой на index.html → Open with Live Server.
4. Для просмотра оформления можно просто дважды нажать на index.html. Для проверки API лучше использовать Live Server.

`npm install` и API-ключ для этого проекта не нужны. Всё оформление, шрифты и иллюстрации уже в папке. Для живого поиска нужен интернет.

## Какие файлы относятся к твоей зоне

| Файл | Что внутри | Что уметь объяснить |
| --- | --- | --- |
| index.html | Все секции страницы, форма, карточки, FAQ, диалог | Semantic HTML, headings, label/for/id, alt, template |
| styles.css | Цвета, шрифты, отступы, Grid/Flexbox, состояния, media queries | Box model, CSS variables, grid columns, breakpoints |
| assets/images/ | Локальные SVG-иллюстрации и иконка сайта | Почему SVG чёткий при масштабировании; зачем alt |
| assets/fonts/ | Локальные шрифты исходного макета и лицензия | @font-face; страница не зависит от Google Fonts во время открытия |
| design/original-design.html | Твой исходный экспорт макета | Как макет переведён в реальную вёрстку |
| app.js | Работа команды: проверки, события, API, DOM, диалог, меню | Нужно понимать общий поток для индивидуальной защиты |

## Что изменено в дизайне

Сохранены голубой фон, оливковый акцент, тёмно-синий текст, округлые формы, шрифты Montserrat/Unbounded и лента. Вместо фиксированного макета сделана реальная страница с гибкой шириной.

Улучшены отступы и иерархия заголовков; добавлены локальные иллюстрации стран, мобильное меню, интерактивный FAQ, видимый keyboard focus и понятные сообщения формы. На телефоне форма, этапы и карточки стоят в одну колонку.

В первоначальном макете были служебные элементы вида sc-raw-select, inline styles, фиксированные размеры и демонстрационные ошибки. В итоговом сайте используются обычные input/select, отдельный styles.css и настоящие состояния интерфейса.

## Как устроен HTML

- `header` содержит верхнюю область сайта, `nav` — навигационные ссылки.
- `main` обозначает основное содержимое. Он один на странице.
- `section` объединяет тематический блок. Его заголовок связан через aria-labelledby.
- `article` — самостоятельная карточка страны.
- `footer` — информация о проекте.
- `h1` — главный заголовок, `h2` — секции, `h3` — карточки и внутренние блоки.
- `label for="email"` связан с `input id="email"`. Нажатие на подпись переносит фокус в поле, а screen reader понимает назначение поля.
- `alt` описывает смысл изображения. У декоративных inline SVG стоит aria-hidden="true".
- `template id="country-template"` хранит заготовку карточки. Она становится видимой, когда JavaScript клонирует её и вставляет в DOM.
- `details/summary` дают раскрывающийся FAQ без отдельной JavaScript-библиотеки.
- `dialog.showModal()` открывает модальное окно; Escape закрывает его средствами браузера.

## Как объяснить CSS

### Переменные / CSS custom properties

В начале styles.css находится `:root` с переменными `--sky`, `--paper`, `--olive`, `--navy` и другими. Если заменить значение --olive, изменятся все элементы, использующие var(--olive).

### Box model

У элемента есть content, padding, border и margin. Правило `box-sizing: border-box` включает padding и border в заданную ширину. Поэтому поля не вылезают из формы после добавления рамки.

### Grid и Flexbox

Grid удобно задаёт строки и колонки. Например, desktop-форма использует `grid-template-columns: repeat(2, minmax(0, 1fr))`: две равные колонки, которым разрешено сжиматься без переполнения.

У карточек на широком экране четыре колонки, на планшете — две, на телефоне — одна. Flexbox используется там, где нужно расположить элементы в одном направлении: в меню, кнопках, строке сортировки и футере.

### Адаптивность / responsive design

`meta name="viewport" content="width=device-width, initial-scale=1"` заставляет браузер учитывать реальную ширину устройства.

| Breakpoint | Основное изменение |
| --- | --- |
| max-width: 1150px | Компактнее промежутки и внутренние отступы |
| max-width: 900px | Блок профиля становится одной колонкой; карточки — двумя |
| max-width: 640px | Мобильное меню; форма, шаги и карточки — одной колонкой |
| max-width: 375px | Дополнительные изменения для узких экранов |

`clamp()` плавно меняет размер заголовка между минимумом и максимумом. `minmax(0, 1fr)` и `min-width: 0` помогают длинному тексту помещаться внутри колонок. `overflow-wrap: anywhere` переносит очень длинные названия.

### Доступность / accessibility

`:focus-visible` показывает, где находится keyboard focus. `prefers-reduced-motion` отключает анимацию для пользователей с такой настройкой. `aria-expanded` у меню соответствует его открытому состоянию. Ошибки связаны с полями через aria-describedby; неверные поля получают aria-invalid.

## Как подключать работу команды

Не меняйте id без согласования: JavaScript ищет элементы по ним.

| Интерфейс | Контракт |
| --- | --- |
| Форма | #profile-form |
| Поля | #full-name, #email, #language, #region, #budget |
| Ошибки | #name-error, #email-error, #language-error, #region-error, #budget-error |
| Общая ошибка | #error-summary |
| Кнопка поиска | #find-button |
| Результаты | #countries, #country-grid, #country-template |
| Состояние | #result-status, #status-title, #status-description |
| Сообщение об принятом профиле | #profile-success |
| Повтор запроса | #retry-button |
| Сортировка / ещё карточки | #sort, #more-button |
| Диалог | #country-dialog, #dialog-close |
| Мобильное меню | .menu-toggle, #nav-links |

Стили состояний используют `#countries[data-state="loading"]` и другие значения state. Внешний вид задаёт CSS, а атрибут data-state переключает JavaScript.

`fieldset #profile-fields` изначально disabled. app.js снимает disabled только после установки обработчиков. Это предотвращает случайную обычную отправку формы, если скрипт не загрузился.

## Общий JavaScript-поток

1. Срабатывает submit формы.
2. preventDefault() отменяет перезагрузку/обычную отправку формы.
3. validateProfile() проверяет поля. При ошибках появляются сообщения и ссылки на поля; запрос не начинается.
4. При корректном вводе показывается сообщение «Profile accepted» и loading.
5. fetch() отправляет GET на countries.dev для выбранного региона.
6. await response.json() превращает JSON-ответ в JavaScript-данные.
7. normalizeCountry() приводит данные API к структуре карточки; filter() оставляет нужные языки.
8. renderCountries() клонирует template, заполняет textContent и добавляет карточки в DOM.
9. При отсутствии совпадений появляется empty, при сбое — error и Try again.

`try/catch/finally`: try выполняет запрос и обработку; catch показывает ошибку; finally снимает loading и снова включает кнопку. AbortController ограничивает длительность запроса и помогает не показывать устаревший ответ.

В API отправляется регион. Имя, email и бюджет не отправляются и не сохраняются приложением. Бюджет показывается как личная цель и сумма на 12 месяцев. Он не означает, что страна доступна по цене.

## Короткий текст для твоей части выступления

> My part was translating our visual design into semantic HTML and external CSS, with responsive layouts. I kept the blue and olive palette, the typography and the ribbon concept. I used CSS Grid for the profile and country cards, and Flexbox for navigation and smaller rows. Media queries change the layout for tablets and phones. Every input has a connected label, and keyboard users have visible focus styles. The HTML provides stable IDs and a card template for our JavaScript integration. We have disclosed the AI assistance and reviewed the code as a group.

Скажи «reviewed the code as a group» только после того, как вы действительно это сделали. При вопросе об AI прямо объясни: AI помог с кодом, оформлением и тестированием; ты изучила, проверила и доработала свою часть.

## Вопросы, которые могут задать

| Вопрос | Короткий ответ |
| --- | --- |
| Why external CSS? | It separates page structure from presentation and makes the styles easier to maintain. |
| What is semantic HTML? | Elements describe the purpose of their content, such as navigation, main content or a standalone article. |
| Grid vs Flexbox? | Grid handles rows and columns; Flexbox handles layout along one main direction. |
| What is a media query? | A CSS condition that applies rules at a particular viewport size or user preference. |
| Why minmax(0, 1fr)? | It creates equal flexible columns and allows content to shrink without overflowing. |
| What does preventDefault do? | It stops native form submission so custom validation runs first. |
| What is JSON? | A text format for exchanging structured data; response.json() parses it into JavaScript values. |
| Why async/await? | It lets asynchronous requests be written in a readable sequence without blocking the page. |
| Why textContent? | It inserts data as text instead of treating it as HTML. |
| How do you handle API errors? | Check response.ok, use try/catch, show an error state and provide retry. |
| Why are fonts local? | The page remains visually consistent without needing an external font request. |

## Что потренировать перед защитой

Попробуй сама изменить основной цвет через :root, поменять desktop-карточки с четырёх колонок на три, добавить ещё один пункт FAQ и объяснить связь label/for/id. Затем покажи ошибки пустой формы, удачный поиск Europe + German и пустой поиск Europe + Japanese.

Перед сдачей впишите Section, реальную ссылку общего GitHub и фактические роли остальных участников. У каждого должны быть настоящие осмысленные коммиты. В требованиях отдельно названа Canva, а исходник у тебя в Figma: уточните, принимается ли Figma/экспорт как design reference. Дедлайн и ограничения API тоже оставлены преподавателем на подтверждение.
