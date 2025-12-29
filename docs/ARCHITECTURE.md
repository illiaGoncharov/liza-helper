# Архитектура SkinSync

## Обзор

SkinSync построен как монорепозиторий с использованием Turborepo. Проект разделён на три основные части:
- **Apps** — клиентские приложения (mobile, web)
- **Packages** — переиспользуемый код
- **Services** — backend сервисы

```
┌─────────────────────────────────────────────────────────────────┐
│                         КЛИЕНТЫ                                  │
├──────────────────────────┬──────────────────────────────────────┤
│   📱 Mobile (Expo)       │         🌐 Web (Next.js)             │
│   React Native           │         React + SSR                   │
└──────────────────────────┴──────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API GATEWAY                              │
│                     (Fastify + tRPC)                            │
└─────────────────────────────────────────────────────────────────┘
                                    │
            ┌───────────────────────┼───────────────────────┐
            ▼                       ▼                       ▼
┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐
│   AI Service      │   │   OCR Service     │   │   Search Service  │
│   (Recommendations│   │   (Google Vision) │   │   (Meilisearch)   │
│    Chat, Analysis)│   │                   │   │                   │
└───────────────────┘   └───────────────────┘   └───────────────────┘
            │                       │                       │
            └───────────────────────┼───────────────────────┘
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                                │
├──────────────────────────┬──────────────────────────────────────┤
│   PostgreSQL (Prisma)    │         Cloudflare R2 (Files)        │
│   Users, Products,       │         Photos, Exports              │
│   Ingredients, Routines  │                                      │
└──────────────────────────┴──────────────────────────────────────┘
```

---

## Структура монорепозитория

```
skinsync/
├── apps/
│   ├── mobile/                 # React Native + Expo
│   │   ├── app/               # Expo Router (file-based routing)
│   │   ├── components/        # Компоненты приложения
│   │   ├── hooks/             # React hooks
│   │   ├── lib/               # Утилиты
│   │   └── assets/            # Изображения, шрифты
│   │
│   └── web/                    # Next.js 14
│       ├── app/               # App Router
│       ├── components/        # Компоненты
│       └── lib/               # Утилиты
│
├── packages/
│   ├── shared/                 # Общий код
│   │   ├── src/
│   │   │   ├── types/         # TypeScript типы
│   │   │   ├── constants/     # Константы
│   │   │   ├── utils/         # Утилиты
│   │   │   └── validators/    # Zod схемы
│   │   └── package.json
│   │
│   ├── ui/                     # UI компоненты
│   │   ├── src/
│   │   │   ├── components/    # Переиспользуемые компоненты
│   │   │   └── hooks/         # UI хуки
│   │   └── package.json
│   │
│   └── config/                 # Конфигурации
│       ├── eslint/            # ESLint конфиг
│       ├── typescript/        # TSConfig
│       └── tailwind/          # Tailwind конфиг
│
├── services/
│   ├── api/                    # Основной API
│   │   ├── src/
│   │   │   ├── routes/        # API routes
│   │   │   ├── services/      # Бизнес-логика
│   │   │   ├── middleware/    # Middleware
│   │   │   └── trpc/          # tRPC роутеры
│   │   └── package.json
│   │
│   ├── ai/                     # AI сервис
│   │   ├── src/
│   │   │   ├── recommendations/ # Система рекомендаций
│   │   │   ├── chat/          # AI чат-бот
│   │   │   ├── analysis/      # Анализ кожи
│   │   │   └── prompts/       # Промпты для LLM
│   │   └── package.json
│   │
│   └── ocr/                    # OCR сервис
│       ├── src/
│       │   ├── scanner/       # Сканирование штрих-кодов
│       │   ├── parser/        # Парсинг INCI
│       │   └── vision/        # Google Cloud Vision
│       └── package.json
│
├── database/
│   ├── prisma/
│   │   ├── schema.prisma      # Схема базы данных
│   │   └── migrations/        # Миграции
│   └── seeds/
│       ├── ingredients.ts     # Начальные ингредиенты
│       └── products.ts        # Тестовые продукты
│
├── docs/                       # Документация
├── scripts/                    # Утилиты
├── turbo.json                  # Конфигурация Turborepo
├── pnpm-workspace.yaml         # pnpm workspace
└── package.json
```

---

## Ключевые решения

### 1. Монорепозиторий с Turborepo

**Почему:**
- Единая кодовая база для mobile и web
- Переиспользование типов и утилит
- Атомарные коммиты для связанных изменений
- Кэширование сборок

### 2. React Native + Expo

**Почему:**
- Один код для iOS и Android
- Expo упрощает разработку и деплой
- Expo Router — file-based routing как в Next.js
- TypeScript из коробки

### 3. Next.js 14 с App Router

**Почему:**
- SSR/SSG для SEO (страницы продуктов, гайды)
- Server Components для производительности
- Отличный DX
- Единый стек с React Native

### 4. Fastify + tRPC

**Почему:**
- Fastify быстрее Express в ~2x
- tRPC даёт end-to-end типизацию
- Автоматическая генерация API клиента
- Легко тестировать

### 5. PostgreSQL + Prisma

**Почему:**
- PostgreSQL — надёжная СУБД для сложных связей
- Prisma — типизированный ORM
- Миграции через Prisma Migrate
- Prisma Studio для отладки

### 6. Meilisearch

**Почему:**
- Быстрый полнотекстовый поиск
- Self-hosted (контроль над данными)
- Поддержка фасетов и фильтров
- Простой API

---

## Схема базы данных

### Основные сущности

```prisma
// Пользователь
model User {
  id              String    @id @default(cuid())
  email           String    @unique
  name            String?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  
  profile         SkinProfile?
  routines        Routine[]
  reviews         ProductReview[]
  journalEntries  SkinJournalEntry[]
  
  // Для Pro пользователей
  role            UserRole  @default(USER)
  clients         Client[]  // Если косметолог
}

// Профиль кожи
model SkinProfile {
  id              String    @id @default(cuid())
  userId          String    @unique
  user            User      @relation(fields: [userId], references: [id])
  
  skinType        SkinType
  concerns        SkinConcern[]
  allergies       String[]
  avoidIngredients String[]
  
  // Ценности
  crueltyFree     Boolean   @default(false)
  vegan           Boolean   @default(false)
  fraganceFree    Boolean   @default(false)
  
  // Бюджет
  budgetMin       Int?
  budgetMax       Int?
  budgetCurrency  String    @default("RUB")
  
  updatedAt       DateTime  @updatedAt
}

// Продукт
model Product {
  id              String    @id @default(cuid())
  name            String
  brand           String
  category        ProductCategory
  
  // Состав
  inciList        String    // Полный INCI
  ingredients     ProductIngredient[]
  
  // Характеристики
  skinTypes       SkinType[]
  concerns        SkinConcern[]
  
  // Этика
  crueltyFree     Boolean   @default(false)
  vegan           Boolean   @default(false)
  certifications  String[]
  
  // Цена
  price           Float?
  currency        String    @default("RUB")
  volume          String?
  
  // Рейтинги
  rating          Float?
  reviewCount     Int       @default(0)
  
  // Мета
  barcode         String?   @unique
  imageUrl        String?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  
  reviews         ProductReview[]
  routineSteps    RoutineStep[]
}

// Ингредиент
model Ingredient {
  id                    String    @id @default(cuid())
  inciName              String    @unique
  commonNames           String[]
  
  // Функции
  functions             IngredientFunction[]
  
  // Для кого
  goodFor               SkinConcern[]
  badFor                SkinConcern[]
  
  // Безопасность
  safetyRating          Int       // 1-10
  safetySource          String?
  ewgRating             Int?
  
  // Совместимость
  worksWellWith         String[]
  avoidCombiningWith    String[]
  
  // Описание
  description           String?
  scientificEvidence    String?
  
  products              ProductIngredient[]
}

// Связь продукт-ингредиент
model ProductIngredient {
  productId       String
  product         Product     @relation(fields: [productId], references: [id])
  ingredientId    String
  ingredient      Ingredient  @relation(fields: [ingredientId], references: [id])
  
  position        Int         // Порядок в составе (важность)
  
  @@id([productId, ingredientId])
}

// Рутина
model Routine {
  id              String    @id @default(cuid())
  userId          String
  user            User      @relation(fields: [userId], references: [id])
  name            String    @default("Моя рутина")
  
  steps           RoutineStep[]
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}

// Шаг рутины
model RoutineStep {
  id              String    @id @default(cuid())
  routineId       String
  routine         Routine   @relation(fields: [routineId], references: [id])
  
  timeOfDay       TimeOfDay // MORNING, EVENING, WEEKLY
  order           Int
  category        StepCategory
  
  productId       String?
  product         Product?  @relation(fields: [productId], references: [id])
  
  notes           String?
  frequency       Frequency @default(DAILY)
}

// Запись в дневнике
model SkinJournalEntry {
  id              String    @id @default(cuid())
  userId          String
  user            User      @relation(fields: [userId], references: [id])
  
  date            DateTime  @default(now())
  skinCondition   Int       // 1-10
  notes           String?
  
  // Факторы
  sleepQuality    Int?
  stressLevel     Int?
  waterIntake     Int?
  menstrualCycle  String?
  
  // Фото (хранится локально, здесь только ID для синхронизации)
  photoId         String?
  
  // Что использовала
  productsUsed    String[]
}

// Отзыв на продукт
model ProductReview {
  id              String    @id @default(cuid())
  userId          String
  user            User      @relation(fields: [userId], references: [id])
  productId       String
  product         Product   @relation(fields: [productId], references: [id])
  
  rating          Int       // 1-5
  review          String?
  
  // Подробности
  skinTypeMatch   Boolean?  // Подошёл по типу кожи?
  wouldRepurchase Boolean?
  usageDuration   String?   // Как долго использовала
  
  createdAt       DateTime  @default(now())
  
  @@unique([userId, productId])
}

// Клиент (для Pro пользователей)
model Client {
  id              String    @id @default(cuid())
  professionalId  String
  professional    User      @relation(fields: [professionalId], references: [id])
  
  name            String
  email           String?
  phone           String?
  
  skinProfile     Json?     // Копия профиля
  notes           String?
  
  visits          ClientVisit[]
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}

// Визит клиента
model ClientVisit {
  id              String    @id @default(cuid())
  clientId        String
  client          Client    @relation(fields: [clientId], references: [id])
  
  date            DateTime  @default(now())
  notes           String?
  recommendations String[]
  procedures      String[]
}

// Enums
enum UserRole {
  USER
  PRO
  ADMIN
}

enum SkinType {
  DRY
  OILY
  COMBINATION
  NORMAL
  SENSITIVE
}

enum SkinConcern {
  ACNE
  AGING
  WRINKLES
  PIGMENTATION
  DRYNESS
  OILINESS
  REDNESS
  SENSITIVITY
  PORES
  DULLNESS
  DARK_CIRCLES
  DEHYDRATION
}

enum ProductCategory {
  CLEANSER
  TONER
  SERUM
  MOISTURIZER
  SUNSCREEN
  EYE_CREAM
  MASK
  EXFOLIATOR
  OIL
  MIST
  LIP_CARE
  BODY_CARE
}

enum TimeOfDay {
  MORNING
  EVENING
  WEEKLY
}

enum StepCategory {
  CLEANSE
  TONE
  TREAT
  MOISTURIZE
  PROTECT
  SPECIAL
}

enum Frequency {
  DAILY
  EVERY_OTHER_DAY
  TWICE_WEEKLY
  WEEKLY
  AS_NEEDED
}

enum IngredientFunction {
  MOISTURIZER
  HUMECTANT
  EMOLLIENT
  ANTIOXIDANT
  ANTI_AGING
  BRIGHTENING
  EXFOLIANT
  ANTI_ACNE
  SOOTHING
  PRESERVATIVE
  FRAGRANCE
  SURFACTANT
  EMULSIFIER
  THICKENER
  PH_ADJUSTER
  UV_FILTER
}
```

---

## AI система рекомендаций

### Архитектура

```
┌─────────────────────────────────────────────────────────────────┐
│                    AI Recommendation Engine                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────┐ │
│  │ User Profile    │    │ Product DB      │    │ Rules Engine│ │
│  │ - Skin type     │    │ - Ingredients   │    │ - Conflicts │ │
│  │ - Concerns      │    │ - Categories    │    │ - Combos    │ │
│  │ - Preferences   │    │ - Ratings       │    │ - Limits    │ │
│  └────────┬────────┘    └────────┬────────┘    └──────┬──────┘ │
│           │                      │                     │        │
│           └──────────────────────┼─────────────────────┘        │
│                                  ▼                               │
│                    ┌─────────────────────────┐                  │
│                    │   Scoring Algorithm     │                  │
│                    │   - Match score         │                  │
│                    │   - Budget fit          │                  │
│                    │   - Values alignment    │                  │
│                    └────────────┬────────────┘                  │
│                                 ▼                                │
│                    ┌─────────────────────────┐                  │
│                    │   LLM Enhancement       │                  │
│                    │   (OpenAI GPT-4)        │                  │
│                    │   - Explanations        │                  │
│                    │   - Personalization     │                  │
│                    └────────────┬────────────┘                  │
│                                 ▼                                │
│                    ┌─────────────────────────┐                  │
│                    │   Final Recommendations │                  │
│                    │   with explanations     │                  │
│                    └─────────────────────────┘                  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Логика скоринга

```typescript
interface RecommendationScore {
  productId: string;
  totalScore: number;
  breakdown: {
    skinTypeMatch: number;     // 0-30 баллов
    concernsMatch: number;     // 0-30 баллов
    ingredientsSafety: number; // 0-20 баллов
    budgetFit: number;         // 0-10 баллов
    valuesMatch: number;       // 0-10 баллов
  };
  reasons: string[];           // Почему рекомендуем
  warnings: string[];          // На что обратить внимание
}
```

### Персонализация

1. **Холодный старт**: Используем данные из онбординга
2. **Обучение**: Учитываем отзывы и фидбек пользователя
3. **Контекст**: Время года, климат, текущая рутина
4. **Коллаборативная фильтрация**: Похожие пользователи

---

## Сервис сканирования (OCR)

### Процесс сканирования

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Камера     │────▶│   Google     │────▶│   INCI       │
│   (Barcode/  │     │   Vision     │     │   Parser     │
│   Photo)     │     │   API        │     │              │
└──────────────┘     └──────────────┘     └──────┬───────┘
                                                  │
                     ┌──────────────┐              │
                     │   Match to   │◀─────────────┘
                     │   Database   │
                     └──────┬───────┘
                            │
          ┌─────────────────┼─────────────────┐
          ▼                 ▼                 ▼
    ┌──────────┐     ┌──────────────┐   ┌──────────┐
    │ Found    │     │ Partial      │   │ Not      │
    │ (show    │     │ Match        │   │ Found    │
    │ product) │     │ (suggest)    │   │ (parse   │
    └──────────┘     └──────────────┘   │ INCI)    │
                                        └──────────┘
```

### Парсинг INCI

```typescript
interface ParsedINCI {
  raw: string;
  ingredients: ParsedIngredient[];
  confidence: number;
}

interface ParsedIngredient {
  name: string;
  position: number;
  matched: boolean;
  ingredientId?: string;
}
```

---

## Безопасность и приватность

### Хранение данных

| Данные | Где хранится | Шифрование |
|--------|--------------|------------|
| Профиль пользователя | PostgreSQL | AES-256 для чувствительных полей |
| Фото кожи | Устройство (по умолчанию) | Да |
| История рутины | PostgreSQL | Нет |
| Токены авторизации | Clerk | Да |

### API безопасность

- Все запросы через HTTPS
- JWT токены с коротким сроком жизни
- Rate limiting
- CORS настроен на конкретные домены

### GDPR/152-ФЗ

- Явное согласие на обработку
- Экспорт данных в JSON/CSV
- Удаление по запросу
- Минимальный сбор данных

---

## Деплой

### Production стек

```
┌─────────────────────────────────────────────────────────────────┐
│                         Vercel                                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                    Next.js (Web)                         │   │
│   └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                                │
┌─────────────────────────────────────────────────────────────────┐
│                      Railway / Render                            │
│   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────┐   │
│   │   API (Fastify) │   │   Meilisearch   │   │  PostgreSQL │   │
│   └─────────────────┘   └─────────────────┘   └─────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                                │
┌─────────────────────────────────────────────────────────────────┐
│                      Cloudflare                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                    R2 (Files)                            │   │
│   └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                                │
┌─────────────────────────────────────────────────────────────────┐
│                    App Stores                                    │
│   ┌─────────────────────────┐   ┌───────────────────────────┐   │
│   │   App Store (iOS)       │   │   Google Play (Android)   │   │
│   │   via EAS Build         │   │   via EAS Build           │   │
│   └─────────────────────────┘   └───────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### CI/CD

- GitHub Actions для CI
- Vercel для автодеплоя web
- EAS для мобильных сборок
- Автотесты на каждый PR
