# Источники данных SkinSync

## Обзор

SkinSync использует несколько источников данных для базы ингредиентов и продуктов. Мы придерживаемся принципа: **доверяй научным источникам, проверяй информацию**.

---

## База ингредиентов

### Основные источники

#### 1. CosIng (European Commission)

**URL:** https://ec.europa.eu/growth/tools-databases/cosing/

**Что берём:**
- Официальные INCI названия
- Функции ингредиентов
- Регуляторный статус в ЕС

**Лицензия:** Открытые данные ЕС

**Как используем:**
```typescript
// Пример структуры из CosIng
{
  inciName: "NIACINAMIDE",
  functions: ["SKIN CONDITIONING", "SMOOTHING"],
  restrictions: null,
  euStatus: "ALLOWED"
}
```

---

#### 2. EWG Skin Deep

**URL:** https://www.ewg.org/skindeep/

**Что берём:**
- Рейтинги безопасности (1-10)
- Озабоченности (concerns)
- Ссылки на исследования

**Лицензия:** Требует согласования для коммерческого использования

**Важно:** EWG иногда критикуют за излишнюю строгость. Мы используем их данные как один из источников, не единственный.

---

#### 3. CIR (Cosmetic Ingredient Review)

**URL:** https://www.cir-safety.org/

**Что берём:**
- Научные обзоры безопасности
- Заключения экспертной панели
- Рекомендуемые концентрации

**Лицензия:** Публичные отчёты

**Как используем:**
```typescript
{
  inciName: "RETINOL",
  cirSafetyAssessment: "Safe as used when formulated to be non-irritating",
  maxConcentration: "1%",
  lastReviewed: "2023"
}
```

---

#### 4. PubChem / PubMed

**URL:** https://pubchem.ncbi.nlm.nih.gov/

**Что берём:**
- Химические свойства
- Научные публикации
- Исследования эффективности

**Лицензия:** Открытый доступ

---

#### 5. Paula's Choice Ingredient Dictionary

**URL:** https://www.paulaschoice.com/ingredient-dictionary

**Что берём (с осторожностью):**
- Описания простым языком
- Информация о функциях

**Лицензия:** Только для справки, не копируем напрямую

---

### Дополнительные источники

| Источник | Что берём | Лицензия |
|----------|-----------|----------|
| SCCS (Scientific Committee on Consumer Safety) | Научные мнения ЕС | Открытый |
| FDA (US) | Регуляторный статус США | Открытый |
| CTFA Dictionary | Стандартные названия | Коммерческая |
| INCIDecoder | Справочная информация | Партнёрство |

---

## База продуктов

### Основные источники

#### 1. Open Beauty Facts

**URL:** https://world.openbeautyfacts.org/

**Что берём:**
- Названия продуктов
- Бренды
- INCI составы
- Штрих-коды
- Фото (CC BY-SA)

**API:** https://world.openbeautyfacts.org/data

**Лицензия:** Open Database License (ODbL)

**Как используем:**
```typescript
// API запрос
const response = await fetch(
  'https://world.openbeautyfacts.org/api/v0/product/3574661527512.json'
);

// Ответ
{
  code: "3574661527512",
  product: {
    product_name: "Hydra Zen Crème",
    brands: "Lancôme",
    ingredients_text: "Aqua, Glycerin, ...",
    categories: "Moisturizers"
  }
}
```

---

#### 2. Краудсорсинг от пользователей

**Что берём:**
- Новые продукты (после модерации)
- Актуальные цены
- Фото
- Информация о наличии

**Процесс:**
1. Пользователь сканирует продукт
2. Если не найден — предлагаем добавить
3. Модерация проверяет данные
4. Добавляем в базу с пометкой источника

---

#### 3. Официальные данные брендов

Для популярных брендов запрашиваем официальные данные:

| Бренд | Статус | Что получаем |
|-------|--------|--------------|
| La Roche-Posay | В процессе | Каталог, составы |
| Librederm | В процессе | Каталог, составы |
| CeraVe | Планируется | - |
| The Ordinary | Планируется | - |

---

### Приоритеты наполнения

#### Фаза 1: MVP (50 продуктов)

Аптечные бренды (популярны в России):
- La Roche-Posay (10 продуктов)
- Bioderma (10 продуктов)
- Avene (5 продуктов)
- CeraVe (10 продуктов)
- Librederm (5 продуктов)
- Vichy (5 продуктов)
- The Ordinary (5 продуктов)

#### Фаза 2: Расширение (200+ продуктов)

- Масс-маркет: Nivea, Garnier, L'Oreal
- Корейская косметика: COSRX, Some By Mi, Missha
- Российские бренды: Aravia, Natura Siberica
- Профессиональные: Holy Land, Christina

#### Фаза 3: Полная база (1000+ продуктов)

- Люкс: Lancôme, Estée Lauder
- Нишевые: Drunk Elephant, Paula's Choice
- Аптечные полные линейки
- Органические бренды

---

## Структура данных

### Ингредиент

```typescript
interface IngredientData {
  // Идентификация
  inciName: string;           // Стандартное INCI название
  casNumber?: string;         // CAS номер
  ecNumber?: string;          // EC номер
  
  // Названия
  commonNames: {
    en: string[];
    ru: string[];
  };
  
  // Функции (из CosIng)
  functions: IngredientFunction[];
  
  // Для какой кожи
  skinCompatibility: {
    goodFor: SkinConcern[];
    cautionFor: SkinConcern[];
    avoidFor: SkinConcern[];
  };
  
  // Безопасность (из разных источников)
  safety: {
    ewgScore?: number;         // 1-10, где 1 лучше
    cirAssessment?: string;
    euStatus: 'allowed' | 'restricted' | 'prohibited';
    maxConcentration?: string;
  };
  
  // Совместимость
  compatibility: {
    worksWellWith: string[];   // INCI names
    avoidWith: string[];       // INCI names
    whyAvoid?: string;
  };
  
  // Описание
  description: {
    short: string;             // Одно предложение
    detailed: string;          // Полное описание
    scientificEvidence: 'strong' | 'moderate' | 'limited' | 'none';
    sources: string[];         // Ссылки на исследования
  };
  
  // Мета
  sources: DataSource[];       // Откуда данные
  lastUpdated: Date;
  verifiedBy?: string;
}
```

### Продукт

```typescript
interface ProductData {
  // Идентификация
  id: string;
  barcode?: string;
  
  // Основное
  name: string;
  brand: string;
  line?: string;              // Линейка (например, "Effaclar")
  category: ProductCategory;
  subcategory?: string;
  
  // Состав
  ingredients: {
    inciList: string;         // Полный INCI как на упаковке
    parsed: ParsedIngredient[];
  };
  
  // Характеристики
  characteristics: {
    skinTypes: SkinType[];
    concerns: SkinConcern[];
    texture?: string;
    finish?: string;
    scent?: 'none' | 'light' | 'medium' | 'strong';
  };
  
  // Этика
  ethics: {
    crueltyFree: boolean;
    vegan: boolean;
    certifications: string[];
  };
  
  // Цена и объём
  pricing: {
    price: number;
    currency: string;
    volume: string;
    pricePerMl?: number;
  };
  
  // Где купить
  retailers: {
    name: string;
    url: string;
    price?: number;
  }[];
  
  // Медиа
  media: {
    primaryImage?: string;
    gallery?: string[];
  };
  
  // Источник данных
  source: {
    type: 'official' | 'openbeautyfacts' | 'user' | 'parsed';
    verified: boolean;
    lastUpdated: Date;
  };
}
```

---

## API интеграции

### Open Beauty Facts

```typescript
// services/products/src/sources/openbeautyfacts.ts

const OBF_BASE_URL = 'https://world.openbeautyfacts.org/api/v0';

export async function searchByBarcode(barcode: string): Promise<OBFProduct | null> {
  const response = await fetch(`${OBF_BASE_URL}/product/${barcode}.json`);
  const data = await response.json();
  
  if (data.status === 0) {
    return null; // Not found
  }
  
  return mapOBFToProduct(data.product);
}

export async function searchByName(query: string): Promise<OBFProduct[]> {
  const response = await fetch(
    `${OBF_BASE_URL}/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1`
  );
  const data = await response.json();
  
  return data.products.map(mapOBFToProduct);
}
```

### Google Cloud Vision (OCR)

```typescript
// services/ocr/src/vision.ts

import { ImageAnnotatorClient } from '@google-cloud/vision';

const client = new ImageAnnotatorClient();

export async function extractTextFromImage(imageBuffer: Buffer): Promise<string> {
  const [result] = await client.textDetection(imageBuffer);
  const detections = result.textAnnotations;
  
  if (!detections || detections.length === 0) {
    throw new Error('No text detected');
  }
  
  return detections[0].description || '';
}

export async function detectBarcode(imageBuffer: Buffer): Promise<string | null> {
  const [result] = await client.productSearch(imageBuffer);
  // ... обработка штрих-кода
}
```

---

## Обновление данных

### Автоматическое

- **Ежедневно:** Синхронизация с Open Beauty Facts
- **Еженедельно:** Проверка актуальности цен
- **Ежемесячно:** Обновление рейтингов безопасности

### Ручное

- Модерация пользовательских добавлений
- Добавление новых продуктов
- Исправление ошибок

### Версионирование

Храним историю изменений для:
- Составов (могут меняться)
- Цен
- Рейтингов

---

## Качество данных

### Верификация

| Уровень | Описание | Индикатор |
|---------|----------|-----------|
| Verified | Проверено командой из официального источника | ✓✓ |
| Trusted | Из надёжного источника (OBF, бренд) | ✓ |
| Community | Добавлено пользователями | ○ |
| Unverified | Не проверено | - |

### Приоритет источников

1. Официальные данные бренда
2. Open Beauty Facts (проверенные)
3. CosIng / EWG / CIR
4. Пользовательские данные (после модерации)

---

## Лицензии и атрибуция

### Open Beauty Facts
- Лицензия: ODbL
- Атрибуция: "Data from Open Beauty Facts (openfoodfacts.org)"

### CosIng
- Лицензия: © European Union
- Атрибуция: "Source: CosIng - European Commission"

### EWG
- Требуется согласование для коммерческого использования

---

## Контрибьюция данных

Пользователи могут помочь улучшить базу:

1. **Добавить продукт** — сканирование + ввод данных
2. **Исправить ошибку** — сообщить о неточности
3. **Добавить фото** — качественное фото упаковки
4. **Обновить цену** — актуальная цена в магазине

Все контрибьюции проходят модерацию перед добавлением в основную базу.
