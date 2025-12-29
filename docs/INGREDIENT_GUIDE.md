# Руководство по базе ингредиентов SkinSync

## Обзор

База ингредиентов — ключевой компонент SkinSync. Она позволяет:
- Анализировать составы продуктов
- Давать персонализированные рекомендации
- Объяснять, что и зачем в составе

---

## Структура ингредиента

### Основные поля

```typescript
interface Ingredient {
  // Идентификация
  id: string;
  inciName: string;              // Международное название (INCI)
  
  // Альтернативные названия
  commonNames: {
    en: string[];                // "Vitamin B3", "Nicotinamide"
    ru: string[];                // "Витамин B3", "Никотинамид"
  };
  
  // Категория
  category: IngredientCategory;
  
  // Функции в косметике
  functions: IngredientFunction[];
  
  // Для какого типа кожи
  skinTypeCompatibility: {
    dry: Compatibility;
    oily: Compatibility;
    combination: Compatibility;
    sensitive: Compatibility;
    normal: Compatibility;
  };
  
  // Какие проблемы решает
  targetConcerns: SkinConcern[];
  
  // Потенциальные проблемы
  potentialIssues: {
    concern: SkinConcern;
    severity: 'low' | 'medium' | 'high';
    description: string;
  }[];
  
  // Безопасность
  safety: SafetyProfile;
  
  // Совместимость с другими ингредиентами
  compatibility: CompatibilityProfile;
  
  // Описание
  description: Description;
}
```

### Типы и енумы

```typescript
type Compatibility = 'excellent' | 'good' | 'neutral' | 'caution' | 'avoid';

enum IngredientCategory {
  ACTIVE = 'active',              // Активные ингредиенты
  MOISTURIZER = 'moisturizer',    // Увлажняющие
  ANTIOXIDANT = 'antioxidant',    // Антиоксиданты
  EXFOLIANT = 'exfoliant',        // Эксфолианты
  PRESERVATIVE = 'preservative',  // Консерванты
  SURFACTANT = 'surfactant',      // ПАВы (очищающие)
  EMULSIFIER = 'emulsifier',      // Эмульгаторы
  FRAGRANCE = 'fragrance',        // Отдушки
  COLORANT = 'colorant',          // Красители
  THICKENER = 'thickener',        // Загустители
  SOLVENT = 'solvent',            // Растворители
  UV_FILTER = 'uv_filter',        // УФ-фильтры
  BOTANICAL = 'botanical',        // Растительные экстракты
  OTHER = 'other'
}

enum IngredientFunction {
  MOISTURIZING = 'moisturizing',
  HYDRATING = 'hydrating',
  ANTI_AGING = 'anti_aging',
  BRIGHTENING = 'brightening',
  ANTI_ACNE = 'anti_acne',
  SOOTHING = 'soothing',
  EXFOLIATING = 'exfoliating',
  ANTIOXIDANT = 'antioxidant',
  CLEANSING = 'cleansing',
  EMULSIFYING = 'emulsifying',
  PRESERVING = 'preserving',
  FRAGRANCE = 'fragrance',
  UV_PROTECTION = 'uv_protection',
  TEXTURE_ENHANCING = 'texture_enhancing',
  PH_ADJUSTING = 'ph_adjusting'
}

enum SkinConcern {
  ACNE = 'acne',
  AGING = 'aging',
  WRINKLES = 'wrinkles',
  FINE_LINES = 'fine_lines',
  PIGMENTATION = 'pigmentation',
  DARK_SPOTS = 'dark_spots',
  DRYNESS = 'dryness',
  DEHYDRATION = 'dehydration',
  OILINESS = 'oiliness',
  REDNESS = 'redness',
  SENSITIVITY = 'sensitivity',
  LARGE_PORES = 'large_pores',
  DULLNESS = 'dullness',
  UNEVEN_TEXTURE = 'uneven_texture',
  DARK_CIRCLES = 'dark_circles'
}
```

---

## Профиль безопасности

```typescript
interface SafetyProfile {
  // Общий рейтинг (1-10, где 1 — самый безопасный)
  overallRating: number;
  
  // Источники рейтинга
  sources: {
    ewg?: number;           // EWG Skin Deep (1-10)
    cir?: string;           // CIR assessment
    sccs?: string;          // EU Scientific Committee
  };
  
  // Регуляторный статус
  regulatoryStatus: {
    eu: 'allowed' | 'restricted' | 'prohibited';
    us: 'allowed' | 'restricted' | 'prohibited';
    maxConcentration?: string;  // "2%", "5%"
  };
  
  // Потенциальные риски
  concerns: {
    type: 'irritation' | 'allergy' | 'photosensitivity' | 'other';
    likelihood: 'rare' | 'occasional' | 'common';
    description: string;
  }[];
  
  // Противопоказания
  contraindications: string[];
  
  // Нужен ли SPF при использовании
  requiresSunscreen: boolean;
  
  // Безопасен ли при беременности
  pregnancySafe: 'yes' | 'no' | 'consult_doctor' | 'unknown';
}
```

---

## Профиль совместимости

```typescript
interface CompatibilityProfile {
  // Хорошо сочетается с
  worksWellWith: {
    ingredientId: string;
    inciName: string;
    reason: string;
  }[];
  
  // Не сочетается с
  avoidWith: {
    ingredientId: string;
    inciName: string;
    reason: string;
    severity: 'avoid' | 'separate';  // avoid = никогда, separate = в разное время
  }[];
  
  // Примеры хороших комбинаций
  synergisticCombos: {
    ingredients: string[];
    benefit: string;
  }[];
}
```

### Правила совместимости

```typescript
// services/ai/src/rules/compatibility.ts

export const COMPATIBILITY_RULES = [
  {
    id: 'retinol_aha',
    rule: 'AVOID_TOGETHER',
    ingredients: ['RETINOL', 'GLYCOLIC ACID', 'LACTIC ACID'],
    reason: 'Могут вызвать сильное раздражение при совместном использовании',
    recommendation: 'Используйте в разные дни или утром/вечером'
  },
  {
    id: 'vitamin_c_niacinamide',
    rule: 'SEPARATE',
    ingredients: ['ASCORBIC ACID', 'NIACINAMIDE'],
    reason: 'При смешивании могут терять эффективность',
    recommendation: 'Подождите 15-30 минут между нанесением'
  },
  {
    id: 'aha_bha',
    rule: 'CAUTION',
    ingredients: ['GLYCOLIC ACID', 'SALICYLIC ACID'],
    reason: 'Двойная эксфолиация может быть слишком агрессивной',
    recommendation: 'Используйте в разные дни, начните с низких концентраций'
  },
  {
    id: 'hyaluronic_niacinamide',
    rule: 'SYNERGY',
    ingredients: ['HYALURONIC ACID', 'NIACINAMIDE'],
    reason: 'Отлично работают вместе для увлажнения и укрепления барьера',
    recommendation: 'Можно смешивать или наслаивать'
  },
  {
    id: 'vitamin_c_e_ferulic',
    rule: 'SYNERGY',
    ingredients: ['ASCORBIC ACID', 'TOCOPHEROL', 'FERULIC ACID'],
    reason: 'Классическая антиоксидантная комбинация, усиливают друг друга',
    recommendation: 'Используйте утром под SPF'
  }
];
```

---

## Описание ингредиента

```typescript
interface Description {
  // Краткое описание (1-2 предложения)
  short: string;
  
  // Полное описание
  detailed: string;
  
  // Научная база
  scientificEvidence: {
    level: 'strong' | 'moderate' | 'limited' | 'anecdotal';
    studies: {
      title: string;
      year: number;
      finding: string;
      url?: string;
    }[];
  };
  
  // Рекомендуемая концентрация
  recommendedConcentration?: {
    min: string;
    optimal: string;
    max: string;
  };
  
  // Как использовать
  howToUse: {
    frequency: string;
    timeOfDay: 'morning' | 'evening' | 'both';
    tips: string[];
  };
}
```

---

## Примеры ингредиентов

### Ниацинамид (Vitamin B3)

```typescript
const niacinamide: Ingredient = {
  id: 'niacinamide',
  inciName: 'NIACINAMIDE',
  
  commonNames: {
    en: ['Vitamin B3', 'Nicotinamide', 'Niacin'],
    ru: ['Витамин B3', 'Никотинамид', 'Ниацин']
  },
  
  category: IngredientCategory.ACTIVE,
  
  functions: [
    IngredientFunction.BRIGHTENING,
    IngredientFunction.ANTI_AGING,
    IngredientFunction.MOISTURIZING,
    IngredientFunction.ANTI_ACNE
  ],
  
  skinTypeCompatibility: {
    dry: 'excellent',
    oily: 'excellent',
    combination: 'excellent',
    sensitive: 'good',
    normal: 'excellent'
  },
  
  targetConcerns: [
    SkinConcern.LARGE_PORES,
    SkinConcern.OILINESS,
    SkinConcern.PIGMENTATION,
    SkinConcern.FINE_LINES,
    SkinConcern.DULLNESS,
    SkinConcern.ACNE
  ],
  
  potentialIssues: [
    {
      concern: SkinConcern.REDNESS,
      severity: 'low',
      description: 'При высоких концентрациях (>10%) может вызвать покраснение у чувствительной кожи'
    }
  ],
  
  safety: {
    overallRating: 1,
    sources: {
      ewg: 1,
      cir: 'Safe as used'
    },
    regulatoryStatus: {
      eu: 'allowed',
      us: 'allowed'
    },
    concerns: [],
    contraindications: [],
    requiresSunscreen: false,
    pregnancySafe: 'yes'
  },
  
  compatibility: {
    worksWellWith: [
      { ingredientId: 'hyaluronic_acid', inciName: 'HYALURONIC ACID', reason: 'Отличная комбинация для увлажнения' },
      { ingredientId: 'zinc', inciName: 'ZINC PCA', reason: 'Вместе регулируют себум' },
      { ingredientId: 'retinol', inciName: 'RETINOL', reason: 'Ниацинамид смягчает раздражение от ретинола' }
    ],
    avoidWith: [],
    synergisticCombos: [
      { ingredients: ['NIACINAMIDE', 'HYALURONIC ACID', 'ZINC PCA'], benefit: 'Идеально для жирной кожи с расширенными порами' }
    ]
  },
  
  description: {
    short: 'Универсальный ингредиент: сужает поры, выравнивает тон, укрепляет барьер кожи.',
    detailed: 'Ниацинамид (витамин B3) — один из самых изученных и многофункциональных ингредиентов...',
    scientificEvidence: {
      level: 'strong',
      studies: [
        {
          title: 'Topical Niacinamide Reduces Yellowing, Wrinkling, Red Blotchiness...',
          year: 2004,
          finding: '5% ниацинамид улучшает морщины, пигментацию и эластичность',
          url: 'https://pubmed.ncbi.nlm.nih.gov/15002684/'
        }
      ]
    },
    recommendedConcentration: {
      min: '2%',
      optimal: '5%',
      max: '10%'
    },
    howToUse: {
      frequency: 'Ежедневно',
      timeOfDay: 'both',
      tips: [
        'Можно использовать утром и вечером',
        'Хорошо сочетается с большинством ингредиентов',
        'Начните с 5% концентрации'
      ]
    }
  }
};
```

### Ретинол

```typescript
const retinol: Ingredient = {
  id: 'retinol',
  inciName: 'RETINOL',
  
  commonNames: {
    en: ['Vitamin A', 'Retinoid'],
    ru: ['Витамин А', 'Ретиноид']
  },
  
  category: IngredientCategory.ACTIVE,
  
  functions: [
    IngredientFunction.ANTI_AGING,
    IngredientFunction.ANTI_ACNE,
    IngredientFunction.EXFOLIATING
  ],
  
  skinTypeCompatibility: {
    dry: 'caution',
    oily: 'good',
    combination: 'good',
    sensitive: 'caution',
    normal: 'excellent'
  },
  
  targetConcerns: [
    SkinConcern.AGING,
    SkinConcern.WRINKLES,
    SkinConcern.FINE_LINES,
    SkinConcern.ACNE,
    SkinConcern.PIGMENTATION,
    SkinConcern.UNEVEN_TEXTURE
  ],
  
  potentialIssues: [
    {
      concern: SkinConcern.DRYNESS,
      severity: 'medium',
      description: 'Может вызывать сухость и шелушение, особенно в начале использования'
    },
    {
      concern: SkinConcern.SENSITIVITY,
      severity: 'medium',
      description: 'Повышает чувствительность кожи к солнцу'
    }
  ],
  
  safety: {
    overallRating: 3,
    sources: {
      ewg: 3,
      cir: 'Safe when used as directed'
    },
    regulatoryStatus: {
      eu: 'allowed',
      us: 'allowed',
      maxConcentration: '1%'
    },
    concerns: [
      {
        type: 'photosensitivity',
        likelihood: 'common',
        description: 'Повышает чувствительность к солнцу'
      },
      {
        type: 'irritation',
        likelihood: 'common',
        description: 'Может вызывать ретиноидный дерматит в начале использования'
      }
    ],
    contraindications: ['Беременность', 'Кормление грудью'],
    requiresSunscreen: true,
    pregnancySafe: 'no'
  },
  
  compatibility: {
    worksWellWith: [
      { ingredientId: 'niacinamide', inciName: 'NIACINAMIDE', reason: 'Ниацинамид уменьшает раздражение' },
      { ingredientId: 'hyaluronic_acid', inciName: 'HYALURONIC ACID', reason: 'Компенсирует сухость' }
    ],
    avoidWith: [
      { ingredientId: 'aha', inciName: 'GLYCOLIC ACID', reason: 'Слишком агрессивно вместе', severity: 'separate' },
      { ingredientId: 'bha', inciName: 'SALICYLIC ACID', reason: 'Может усилить раздражение', severity: 'separate' },
      { ingredientId: 'benzoyl_peroxide', inciName: 'BENZOYL PEROXIDE', reason: 'Может дезактивировать ретинол', severity: 'avoid' },
      { ingredientId: 'vitamin_c', inciName: 'ASCORBIC ACID', reason: 'Разный pH, лучше разделить', severity: 'separate' }
    ],
    synergisticCombos: []
  },
  
  description: {
    short: 'Золотой стандарт anti-age: стимулирует обновление кожи, борется с морщинами и акне.',
    detailed: 'Ретинол — форма витамина А, один из самых изученных и эффективных anti-age ингредиентов...',
    scientificEvidence: {
      level: 'strong',
      studies: []
    },
    recommendedConcentration: {
      min: '0.1%',
      optimal: '0.3-0.5%',
      max: '1%'
    },
    howToUse: {
      frequency: 'Начните 1-2 раза в неделю, постепенно увеличивайте',
      timeOfDay: 'evening',
      tips: [
        'Используйте только вечером',
        'Обязательно SPF днём',
        'Начните с низкой концентрации',
        'Не смешивайте с кислотами в одном применении'
      ]
    }
  }
};
```

---

## Алгоритм анализа состава

```typescript
// services/ai/src/analysis/ingredientAnalysis.ts

interface AnalysisResult {
  product: Product;
  userProfile: SkinProfile;
  
  // Общая оценка для пользователя
  overallScore: number;  // 0-100
  
  // Детали
  highlights: {
    type: 'good' | 'caution' | 'avoid';
    ingredient: Ingredient;
    reason: string;
  }[];
  
  // Конфликты в составе
  conflicts: {
    ingredients: [Ingredient, Ingredient];
    severity: 'warning' | 'avoid';
    description: string;
  }[];
  
  // Рекомендации
  recommendations: string[];
}

async function analyzeProductForUser(
  product: Product,
  userProfile: SkinProfile
): Promise<AnalysisResult> {
  const ingredients = await getProductIngredients(product);
  
  const highlights = [];
  const conflicts = [];
  let score = 70; // Базовый балл
  
  // 1. Проверяем каждый ингредиент
  for (const ing of ingredients) {
    // Проверка на аллергии пользователя
    if (userProfile.allergies.includes(ing.inciName)) {
      highlights.push({
        type: 'avoid',
        ingredient: ing,
        reason: `В вашем списке аллергенов`
      });
      score -= 30;
      continue;
    }
    
    // Проверка на избегаемые ингредиенты
    if (userProfile.avoidIngredients.includes(ing.inciName)) {
      highlights.push({
        type: 'avoid',
        ingredient: ing,
        reason: `Вы указали, что избегаете этот ингредиент`
      });
      score -= 15;
      continue;
    }
    
    // Проверка совместимости с типом кожи
    const compatibility = ing.skinTypeCompatibility[userProfile.skinType];
    if (compatibility === 'avoid') {
      highlights.push({
        type: 'avoid',
        ingredient: ing,
        reason: `Не рекомендуется для ${skinTypeLabel(userProfile.skinType)} кожи`
      });
      score -= 20;
    } else if (compatibility === 'caution') {
      highlights.push({
        type: 'caution',
        ingredient: ing,
        reason: `Используйте с осторожностью для ${skinTypeLabel(userProfile.skinType)} кожи`
      });
      score -= 5;
    } else if (compatibility === 'excellent') {
      // Бонус за отличное соответствие
      if (ing.category === IngredientCategory.ACTIVE) {
        highlights.push({
          type: 'good',
          ingredient: ing,
          reason: `Отлично подходит для вашего типа кожи`
        });
        score += 5;
      }
    }
    
    // Проверка на целевые проблемы пользователя
    const matchingConcerns = ing.targetConcerns.filter(
      c => userProfile.concerns.includes(c)
    );
    if (matchingConcerns.length > 0) {
      highlights.push({
        type: 'good',
        ingredient: ing,
        reason: `Помогает с: ${matchingConcerns.map(concernLabel).join(', ')}`
      });
      score += matchingConcerns.length * 3;
    }
  }
  
  // 2. Проверяем конфликты между ингредиентами
  for (const rule of COMPATIBILITY_RULES) {
    const found = rule.ingredients.filter(
      name => ingredients.some(i => i.inciName === name)
    );
    if (found.length >= 2) {
      conflicts.push({
        ingredients: found.slice(0, 2).map(name => 
          ingredients.find(i => i.inciName === name)!
        ),
        severity: rule.rule === 'AVOID_TOGETHER' ? 'avoid' : 'warning',
        description: rule.reason
      });
      score -= rule.rule === 'AVOID_TOGETHER' ? 15 : 5;
    }
  }
  
  // 3. Нормализуем скор
  score = Math.max(0, Math.min(100, score));
  
  // 4. Формируем рекомендации
  const recommendations = generateRecommendations(highlights, conflicts, userProfile);
  
  return {
    product,
    userProfile,
    overallScore: score,
    highlights,
    conflicts,
    recommendations
  };
}
```

---

## Добавление новых ингредиентов

### Процесс

1. **Поиск в источниках** — CosIng, EWG, PubMed
2. **Заполнение шаблона** — все обязательные поля
3. **Верификация** — проверка экспертом или источниками
4. **Добавление в базу** — через Prisma seed или админку

### Шаблон для добавления

```typescript
// database/seeds/ingredients/template.ts

const newIngredient: IngredientSeed = {
  inciName: 'INGREDIENT_NAME',
  commonNames: {
    en: [],
    ru: []
  },
  category: IngredientCategory.ACTIVE,
  functions: [],
  skinTypeCompatibility: {
    dry: 'neutral',
    oily: 'neutral',
    combination: 'neutral',
    sensitive: 'neutral',
    normal: 'neutral'
  },
  targetConcerns: [],
  safety: {
    overallRating: 5,
    sources: {},
    regulatoryStatus: {
      eu: 'allowed',
      us: 'allowed'
    },
    concerns: [],
    contraindications: [],
    requiresSunscreen: false,
    pregnancySafe: 'unknown'
  },
  description: {
    short: '',
    detailed: '',
    scientificEvidence: {
      level: 'limited',
      studies: []
    }
  }
};
```

---

## FAQ

### Откуда берутся рейтинги безопасности?

Мы агрегируем данные из:
- EWG Skin Deep (с пометкой, что они иногда консервативны)
- CIR (Cosmetic Ingredient Review)
- SCCS (EU Scientific Committee)
- Научные публикации

Показываем рейтинг с указанием источника.

### Почему некоторые ингредиенты без рейтинга?

Если у нас нет надёжных данных — мы честно пишем "нет данных" вместо угадывания.

### Как обновляется база?

- Автоматически: синхронизация с CosIng раз в месяц
- Вручную: добавление новых ингредиентов командой
- От пользователей: предложения проходят модерацию
