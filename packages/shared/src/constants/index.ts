/**
 * SkinSync - Shared Constants
 * Общие константы для всех приложений
 */

import { SkinType, SkinConcern, ProductCategory, StepCategory } from '../types';

// ============================================
// LABELS (для UI)
// ============================================

export const SKIN_TYPE_LABELS: Record<SkinType, { ru: string; en: string }> = {
  [SkinType.DRY]: { ru: 'Сухая', en: 'Dry' },
  [SkinType.OILY]: { ru: 'Жирная', en: 'Oily' },
  [SkinType.COMBINATION]: { ru: 'Комбинированная', en: 'Combination' },
  [SkinType.NORMAL]: { ru: 'Нормальная', en: 'Normal' },
  [SkinType.SENSITIVE]: { ru: 'Чувствительная', en: 'Sensitive' },
};

export const SKIN_CONCERN_LABELS: Record<SkinConcern, { ru: string; en: string }> = {
  [SkinConcern.ACNE]: { ru: 'Акне', en: 'Acne' },
  [SkinConcern.AGING]: { ru: 'Возрастные изменения', en: 'Aging' },
  [SkinConcern.WRINKLES]: { ru: 'Морщины', en: 'Wrinkles' },
  [SkinConcern.FINE_LINES]: { ru: 'Мелкие морщинки', en: 'Fine Lines' },
  [SkinConcern.PIGMENTATION]: { ru: 'Пигментация', en: 'Pigmentation' },
  [SkinConcern.DARK_SPOTS]: { ru: 'Тёмные пятна', en: 'Dark Spots' },
  [SkinConcern.DRYNESS]: { ru: 'Сухость', en: 'Dryness' },
  [SkinConcern.DEHYDRATION]: { ru: 'Обезвоженность', en: 'Dehydration' },
  [SkinConcern.OILINESS]: { ru: 'Жирность', en: 'Oiliness' },
  [SkinConcern.REDNESS]: { ru: 'Покраснения', en: 'Redness' },
  [SkinConcern.SENSITIVITY]: { ru: 'Чувствительность', en: 'Sensitivity' },
  [SkinConcern.LARGE_PORES]: { ru: 'Расширенные поры', en: 'Large Pores' },
  [SkinConcern.DULLNESS]: { ru: 'Тусклость', en: 'Dullness' },
  [SkinConcern.UNEVEN_TEXTURE]: { ru: 'Неровный рельеф', en: 'Uneven Texture' },
  [SkinConcern.DARK_CIRCLES]: { ru: 'Тёмные круги под глазами', en: 'Dark Circles' },
};

export const PRODUCT_CATEGORY_LABELS: Record<ProductCategory, { ru: string; en: string }> = {
  [ProductCategory.CLEANSER]: { ru: 'Очищение', en: 'Cleanser' },
  [ProductCategory.TONER]: { ru: 'Тоник', en: 'Toner' },
  [ProductCategory.SERUM]: { ru: 'Сыворотка', en: 'Serum' },
  [ProductCategory.MOISTURIZER]: { ru: 'Увлажняющий крем', en: 'Moisturizer' },
  [ProductCategory.SUNSCREEN]: { ru: 'Солнцезащитный крем', en: 'Sunscreen' },
  [ProductCategory.EYE_CREAM]: { ru: 'Крем для глаз', en: 'Eye Cream' },
  [ProductCategory.MASK]: { ru: 'Маска', en: 'Mask' },
  [ProductCategory.EXFOLIATOR]: { ru: 'Эксфолиант', en: 'Exfoliator' },
  [ProductCategory.OIL]: { ru: 'Масло', en: 'Oil' },
  [ProductCategory.MIST]: { ru: 'Мист', en: 'Mist' },
  [ProductCategory.LIP_CARE]: { ru: 'Уход за губами', en: 'Lip Care' },
  [ProductCategory.BODY_CARE]: { ru: 'Уход за телом', en: 'Body Care' },
};

export const STEP_CATEGORY_LABELS: Record<StepCategory, { ru: string; en: string }> = {
  [StepCategory.CLEANSE]: { ru: 'Очищение', en: 'Cleanse' },
  [StepCategory.TONE]: { ru: 'Тонизирование', en: 'Tone' },
  [StepCategory.TREAT]: { ru: 'Лечение', en: 'Treat' },
  [StepCategory.MOISTURIZE]: { ru: 'Увлажнение', en: 'Moisturize' },
  [StepCategory.PROTECT]: { ru: 'Защита', en: 'Protect' },
  [StepCategory.SPECIAL]: { ru: 'Специальный уход', en: 'Special' },
};

// ============================================
// ROUTINE ORDER
// ============================================

export const MORNING_ROUTINE_ORDER: StepCategory[] = [
  StepCategory.CLEANSE,
  StepCategory.TONE,
  StepCategory.TREAT,
  StepCategory.MOISTURIZE,
  StepCategory.PROTECT, // SPF
];

export const EVENING_ROUTINE_ORDER: StepCategory[] = [
  StepCategory.CLEANSE, // Первое очищение (масло/бальзам)
  StepCategory.CLEANSE, // Второе очищение (гель/пенка)
  StepCategory.TONE,
  StepCategory.TREAT,
  StepCategory.MOISTURIZE,
];

// ============================================
// COMPATIBILITY RULES
// ============================================

export interface CompatibilityRule {
  id: string;
  rule: 'AVOID_TOGETHER' | 'SEPARATE' | 'CAUTION' | 'SYNERGY';
  ingredients: string[];
  reason: string;
  recommendation: string;
}

export const COMPATIBILITY_RULES: CompatibilityRule[] = [
  {
    id: 'retinol_aha',
    rule: 'SEPARATE',
    ingredients: ['RETINOL', 'GLYCOLIC ACID', 'LACTIC ACID', 'MANDELIC ACID'],
    reason: 'Могут вызвать сильное раздражение при совместном использовании',
    recommendation: 'Используйте в разные дни или утром/вечером',
  },
  {
    id: 'retinol_bha',
    rule: 'SEPARATE',
    ingredients: ['RETINOL', 'SALICYLIC ACID'],
    reason: 'Оба могут раздражать кожу',
    recommendation: 'Используйте в разные дни',
  },
  {
    id: 'retinol_benzoyl',
    rule: 'AVOID_TOGETHER',
    ingredients: ['RETINOL', 'BENZOYL PEROXIDE'],
    reason: 'Бензоил пероксид может дезактивировать ретинол',
    recommendation: 'Не смешивайте, используйте в разное время суток',
  },
  {
    id: 'vitamin_c_niacinamide',
    rule: 'SEPARATE',
    ingredients: ['ASCORBIC ACID', 'NIACINAMIDE'],
    reason: 'Разный pH может снизить эффективность',
    recommendation: 'Подождите 15-30 минут между нанесением или используйте в разное время',
  },
  {
    id: 'vitamin_c_aha_bha',
    rule: 'CAUTION',
    ingredients: ['ASCORBIC ACID', 'GLYCOLIC ACID', 'SALICYLIC ACID'],
    reason: 'Кислая среда может вызвать раздражение',
    recommendation: 'Используйте витамин C утром, кислоты вечером',
  },
  {
    id: 'aha_bha',
    rule: 'CAUTION',
    ingredients: ['GLYCOLIC ACID', 'SALICYLIC ACID', 'LACTIC ACID'],
    reason: 'Двойная эксфолиация может быть слишком агрессивной',
    recommendation: 'Начните с низких концентраций, используйте в разные дни',
  },
  {
    id: 'hyaluronic_niacinamide',
    rule: 'SYNERGY',
    ingredients: ['HYALURONIC ACID', 'NIACINAMIDE'],
    reason: 'Отлично работают вместе для увлажнения и укрепления барьера',
    recommendation: 'Можно смешивать или наслаивать',
  },
  {
    id: 'vitamin_c_e_ferulic',
    rule: 'SYNERGY',
    ingredients: ['ASCORBIC ACID', 'TOCOPHEROL', 'FERULIC ACID'],
    reason: 'Классическая антиоксидантная комбинация, усиливают друг друга',
    recommendation: 'Используйте утром под SPF',
  },
  {
    id: 'niacinamide_retinol',
    rule: 'SYNERGY',
    ingredients: ['NIACINAMIDE', 'RETINOL'],
    reason: 'Ниацинамид помогает уменьшить раздражение от ретинола',
    recommendation: 'Отличная комбинация для вечернего ухода',
  },
  {
    id: 'peptides_aha',
    rule: 'SEPARATE',
    ingredients: ['MATRIXYL', 'ARGIRELINE', 'GLYCOLIC ACID', 'SALICYLIC ACID'],
    reason: 'Низкий pH кислот может разрушить пептиды',
    recommendation: 'Используйте в разное время суток',
  },
];

// ============================================
// BUDGET RANGES (RUB)
// ============================================

export const BUDGET_RANGES = [
  { id: 'budget', label: { ru: 'До 500 ₽', en: 'Under 500 ₽' }, min: 0, max: 500 },
  { id: 'affordable', label: { ru: '500 - 1500 ₽', en: '500 - 1500 ₽' }, min: 500, max: 1500 },
  { id: 'midrange', label: { ru: '1500 - 3000 ₽', en: '1500 - 3000 ₽' }, min: 1500, max: 3000 },
  { id: 'premium', label: { ru: '3000 - 5000 ₽', en: '3000 - 5000 ₽' }, min: 3000, max: 5000 },
  { id: 'luxury', label: { ru: 'Более 5000 ₽', en: 'Over 5000 ₽' }, min: 5000, max: Infinity },
];

// ============================================
// POPULAR BRANDS (Russia)
// ============================================

export const POPULAR_BRANDS = {
  pharmacy: [
    'La Roche-Posay',
    'Bioderma',
    'Avene',
    'Vichy',
    'CeraVe',
    'Eucerin',
    'Librederm',
    'Uriage',
  ],
  massMarket: [
    'Nivea',
    'Garnier',
    "L'Oreal",
    'Neutrogena',
    'Mixa',
    'Чистая Линия',
    'Черный Жемчуг',
  ],
  korean: [
    'COSRX',
    'Some By Mi',
    'Missha',
    'Innisfree',
    'Etude House',
    'The Face Shop',
    'Purito',
    'ISNTREE',
  ],
  professional: [
    'The Ordinary',
    "Paula's Choice",
    'Holy Land',
    'Christina',
    'Aravia Professional',
  ],
  russian: [
    'Librederm',
    'Aravia',
    'Natura Siberica',
    'Organic Kitchen',
    'Levrana',
  ],
};

// ============================================
// APP CONFIG
// ============================================

export const APP_CONFIG = {
  name: 'SkinSync',
  tagline: 'Умный уход. Честные составы.',
  
  // Лимиты Free версии
  freeLimits: {
    scansPerDay: 10,
    maxRoutineProducts: 5,
    maxSavedProducts: 20,
  },
  
  // Цены (RUB)
  pricing: {
    premium: {
      monthly: 299,
      yearly: 2390,
    },
    pro: {
      monthly: 999,
    },
  },
  
  // Пробный период
  trial: {
    days: 7,
    reminderBeforeDays: 2,
  },
};

// ============================================
// RATING THRESHOLDS
// ============================================

export const RATING_THRESHOLDS = {
  excellent: 80,  // 80-100
  good: 60,       // 60-79
  okay: 40,       // 40-59
  caution: 20,    // 20-39
  avoid: 0,       // 0-19
};

export function getRatingLabel(score: number): { ru: string; en: string } {
  if (score >= RATING_THRESHOLDS.excellent) {
    return { ru: 'Отлично подходит', en: 'Excellent match' };
  }
  if (score >= RATING_THRESHOLDS.good) {
    return { ru: 'Хороший выбор', en: 'Good choice' };
  }
  if (score >= RATING_THRESHOLDS.okay) {
    return { ru: 'Подойдёт', en: 'Suitable' };
  }
  if (score >= RATING_THRESHOLDS.caution) {
    return { ru: 'С осторожностью', en: 'Use with caution' };
  }
  return { ru: 'Не рекомендуем', en: 'Not recommended' };
}
