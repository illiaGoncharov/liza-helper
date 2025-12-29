# Установка и настройка SkinSync

Пошаговое руководство по запуску проекта для разработки.

## Требования

### Обязательные

- **Node.js** 20.0.0 или выше
- **pnpm** 8.0.0 или выше
- **PostgreSQL** 15 или выше

### Рекомендуемые

- **Docker** и **Docker Compose** — для базы данных
- **VS Code** с расширениями:
  - ESLint
  - Prettier
  - Prisma
  - Tailwind CSS IntelliSense

### Для мобильной разработки

- **iOS**: macOS + Xcode 15+
- **Android**: Android Studio + JDK 17
- **Expo Go** на телефоне (для быстрого тестирования)

---

## Шаг 1: Клонирование репозитория

```bash
git clone https://github.com/your-username/skinsync.git
cd skinsync
```

---

## Шаг 2: Установка зависимостей

Мы используем pnpm как пакетный менеджер:

```bash
# Если pnpm не установлен
npm install -g pnpm

# Установка всех зависимостей
pnpm install
```

---

## Шаг 3: Настройка переменных окружения

Скопируй файл примера:

```bash
cp .env.example .env.local
```

Отредактируй `.env.local`:

```env
# База данных
DATABASE_URL="postgresql://postgres:password@localhost:5432/skinsync"

# Аутентификация (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

# AI (OpenAI)
OPENAI_API_KEY="sk-..."

# OCR (Google Cloud Vision)
GOOGLE_CLOUD_PROJECT_ID="your-project-id"
GOOGLE_APPLICATION_CREDENTIALS="path/to/credentials.json"

# Хранение файлов (Cloudflare R2)
R2_ACCOUNT_ID="..."
R2_ACCESS_KEY_ID="..."
R2_SECRET_ACCESS_KEY="..."
R2_BUCKET_NAME="skinsync"

# Поиск (Meilisearch)
MEILISEARCH_HOST="http://localhost:7700"
MEILISEARCH_API_KEY="masterKey"

# Приложение
NEXT_PUBLIC_APP_URL="http://localhost:3000"
API_URL="http://localhost:4000"
```

---

## Шаг 4: Запуск базы данных

### Вариант A: Docker (рекомендуется)

```bash
# Запустить PostgreSQL и Meilisearch
docker-compose up -d

# Проверить статус
docker-compose ps
```

### Вариант B: Локальная установка

Убедись, что PostgreSQL запущен и создай базу:

```bash
createdb skinsync
```

---

## Шаг 5: Миграции и начальные данные

```bash
# Применить миграции Prisma
pnpm db:migrate

# Сгенерировать Prisma Client
pnpm db:generate

# Заполнить начальными данными (ингредиенты, тестовые продукты)
pnpm db:seed
```

---

## Шаг 6: Запуск проекта

### Все сервисы сразу

```bash
pnpm dev
```

Это запустит:
- Web (Next.js): http://localhost:3000
- API (Fastify): http://localhost:4000
- Mobile (Expo): инструкции в консоли

### Отдельные сервисы

```bash
# Только веб
pnpm dev --filter=web

# Только API
pnpm dev --filter=api

# Только мобильное приложение
pnpm dev --filter=mobile
```

---

## Структура команд

| Команда | Описание |
|---------|----------|
| `pnpm dev` | Запустить все в dev-режиме |
| `pnpm build` | Собрать все пакеты |
| `pnpm test` | Запустить тесты |
| `pnpm test:watch` | Тесты в watch-режиме |
| `pnpm lint` | Проверить линтером |
| `pnpm lint:fix` | Исправить ошибки линтера |
| `pnpm typecheck` | Проверить типы TypeScript |
| `pnpm format` | Отформатировать код (Prettier) |
| `pnpm db:migrate` | Применить миграции |
| `pnpm db:migrate:dev` | Создать новую миграцию |
| `pnpm db:seed` | Заполнить тестовыми данными |
| `pnpm db:studio` | Открыть Prisma Studio |
| `pnpm db:generate` | Сгенерировать Prisma Client |
| `pnpm clean` | Очистить node_modules и кэш |

---

## Получение API ключей

### OpenAI

1. Зарегистрируйся на https://platform.openai.com
2. Перейди в API Keys
3. Создай новый ключ
4. Добавь в `.env.local` как `OPENAI_API_KEY`

### Clerk (аутентификация)

1. Зарегистрируйся на https://clerk.com
2. Создай новое приложение
3. Скопируй ключи из Dashboard
4. Добавь в `.env.local`

### Google Cloud Vision (OCR)

1. Создай проект в Google Cloud Console
2. Включи Cloud Vision API
3. Создай Service Account и скачай JSON-ключ
4. Укажи путь к файлу в `GOOGLE_APPLICATION_CREDENTIALS`

### Cloudflare R2 (опционально)

1. Зарегистрируйся в Cloudflare
2. Создай R2 bucket
3. Создай API токен с правами на R2
4. Добавь credentials в `.env.local`

---

## Мобильная разработка

### Expo Go (быстрый старт)

1. Установи Expo Go на телефон
2. Запусти `pnpm dev --filter=mobile`
3. Отсканируй QR-код из консоли

### Эмуляторы

```bash
# iOS (только macOS)
pnpm mobile:ios

# Android
pnpm mobile:android
```

### Сборка для тестирования

```bash
# Development build для iOS
cd apps/mobile
eas build --profile development --platform ios

# Development build для Android
eas build --profile development --platform android
```

---

## Возможные проблемы

### Ошибка подключения к базе данных

```
Error: Can't reach database server at localhost:5432
```

**Решение**: Убедись, что PostgreSQL запущен:
```bash
docker-compose up -d postgres
# или
brew services start postgresql
```

### Ошибки TypeScript

```bash
# Пересоздай типы
pnpm db:generate
pnpm typecheck
```

### Проблемы с зависимостями

```bash
# Очисти и переустанови
pnpm clean
pnpm install
```

### Expo не запускается

```bash
# Очисти кэш Expo
cd apps/mobile
npx expo start --clear
```

---

## Следующие шаги

1. Изучи [ARCHITECTURE.md](./ARCHITECTURE.md) — как устроен проект
2. Прочитай [CONTRIBUTING.md](../CONTRIBUTING.md) — как контрибьютить
3. Загляни в [ROADMAP.md](./ROADMAP.md) — что планируется

---

## Нужна помощь?

- Создай Issue на GitHub
- Напиши в Discussions
