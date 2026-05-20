# Декомпозиция (React + TypeScript)

[![CI/CD](https://github.com/DIvK-Neto/HW_12-5_react-composition-decomposition/actions/workflows/web.yml/badge.svg)](https://github.com/DIvK-Neto/HW_12-5_react-composition-decomposition/actions/workflows/web.yml)

[Демо «Декомпозиция»](https://DIvK-Neto.github.io/HW_12-5_react-composition-decomposition/)

![Скриншот страницы](docs/screenshot/screenshot_1.png)

Проект демонстрирует декомпозицию интерфейса на независимые компоненты. Реализованы верхняя строка, блок новостей, курсы валют, поисковый блок, баннер, а также блоки «Погода», «Карта Германии», «Посещаемое», «Телепрограмма», «Эфир». Компоненты настраиваются через `props`, повторяющиеся элементы переиспользуются.

## 📚 Документация

- [Функциональность](docs/features.md)
- [Установка и запуск](docs/installation.md)
- [Используемые технологии](docs/tech-stack.md)
- [Структура проекта](docs/file-structure.md)

## ✨ Особенности

- **Полная декомпозиция** – каждый блок вынесен в отдельный компонент-сборщик.
- **Настраиваемость через `props`** – списки данных передаются как массивы.
- **Адаптивная вёрстка** – горизонтальная прокрутка при масштабировании.
- **Чистый CSS** – без сторонних фреймворков.
- **TypeScript + TSDoc** – типизация и документация компонентов.

## 🚀 Быстрый старт


```bash
npm install
```


```bash
npm run dev
```

## 🛠️ Сборка для продакшена


```bash
npm run build
```

Собранные файлы лежат в папке `dist/`.