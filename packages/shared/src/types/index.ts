/**
 * SkinSync - Shared Types
 * Общие типы для всех приложений
 */

// ============================================
// ENUMS
// ============================================

export enum SkinType {
  DRY = 'dry',
  OILY = 'oily',
  COMBINATION = 'combination',
  NORMAL = 'normal',
  SENSITIVE = 'sensitive',
}

export enum SkinConcern {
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
  DARK_CIRCLES = 'dark_circles',
}

export enum ProductCategory {
  CLEANSER = 'cleanser',
  TONER = 'toner',
  SERUM = 'serum',
  MOISTURIZER = 'moisturizer',
  SUNSCREEN = 'sunscreen',
  EYE_CREAM = 'eye_cream',
  MASK = 'mask',
  EXFOLIATOR = 'exfoliator',
  OIL = 'oil',
  MIST = 'mist',
  LIP_CARE = 'lip_care',
  BODY_CARE = 'body_care',
}

export enum IngredientCategory {
  ACTIVE = 'active',
  MOISTURIZER = 'moisturizer',
  ANTIOXIDANT = 'antioxidant',
  EXFOLIANT = 'exfoliant',
  PRESERVATIVE = 'preservative',
  SURFACTANT = 'surfactant',
  EMULSIFIER = 'emulsifier',
  FRAGRANCE = 'fragrance',
  COLORANT = 'colorant',
  THICKENER = 'thickener',
  SOLVENT = 'solvent',
  UV_FILTER = 'uv_filter',
  BOTANICAL = 'botanical',
  OTHER = 'other',
}

export enum IngredientFunction {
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
  PH_ADJUSTING = 'ph_adjusting',
}

export enum TimeOfDay {
  MORNING = 'morning',
  EVENING = 'evening',
  WEEKLY = 'weekly',
}

export enum StepCategory {
  CLEANSE = 'cleanse',
  TONE = 'tone',
  TREAT = 'treat',
  MOISTURIZE = 'moisturize',
  PROTECT = 'protect',
  SPECIAL = 'special',
}

export enum Frequency {
  DAILY = 'daily',
  EVERY_OTHER_DAY = 'every_other_day',
  TWICE_WEEKLY = 'twice_weekly',
  WEEKLY = 'weekly',
  AS_NEEDED = 'as_needed',
}

export enum UserRole {
  USER = 'user',
  PRO = 'pro',
  ADMIN = 'admin',
}

export type Compatibility = 'excellent' | 'good' | 'neutral' | 'caution' | 'avoid';
export type EvidenceLevel = 'strong' | 'moderate' | 'limited' | 'anecdotal';
export type HighlightType = 'good' | 'neutral' | 'caution' | 'avoid';

// ============================================
// USER
// ============================================

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
  role: UserRole;
  profile?: SkinProfile;
}

export interface SkinProfile {
  id: string;
  userId: string;
  skinType: SkinType;
  concerns: SkinConcern[];
  allergies: string[];
  avoidIngredients: string[];
  
  // Ценности
  values: UserValues;
  
  // Бюджет
  budget: BudgetRange;
  
  updatedAt: Date;
}

export interface UserValues {
  crueltyFree: boolean;
  vegan: boolean;
  fragranceFree: boolean;
  organic: boolean;
  sustainable: boolean;
}

export interface BudgetRange {
  min: number;
  max: number;
  currency: string;
}

// ============================================
// PRODUCT
// ============================================

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  subcategory?: string;
  
  // Состав
  inciList: string;
  ingredients: ProductIngredient[];
  
  // Характеристики
  skinTypes: SkinType[];
  concerns: SkinConcern[];
  
  // Этика
  crueltyFree: boolean;
  vegan: boolean;
  certifications: string[];
  
  // Цена
  price?: number;
  currency: string;
  volume?: string;
  pricePerMl?: number;
  
  // Рейтинги
  rating?: number;
  reviewCount: number;
  
  // Медиа
  imageUrl?: string;
  barcode?: string;
  
  // Мета
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductIngredient {
  ingredientId: string;
  inciName: string;
  position: number; // Порядок в составе (важность)
}

export interface ProductAnalysis {
  product: Product;
  overallScore: number; // 0-100
  highlights: IngredientHighlight[];
  conflicts: IngredientConflict[];
  recommendations: string[];
}

export interface IngredientHighlight {
  type: HighlightType;
  ingredient: Ingredient;
  reason: string;
}

export interface IngredientConflict {
  ingredients: [Ingredient, Ingredient];
  severity: 'warning' | 'avoid';
  description: string;
}

// ============================================
// INGREDIENT
// ============================================

export interface Ingredient {
  id: string;
  inciName: string;
  commonNames: LocalizedStrings;
  
  category: IngredientCategory;
  functions: IngredientFunction[];
  
  // Совместимость с типами кожи
  skinTypeCompatibility: Record<SkinType, Compatibility>;
  
  // Целевые проблемы
  targetConcerns: SkinConcern[];
  potentialIssues: PotentialIssue[];
  
  // Безопасность
  safety: SafetyProfile;
  
  // Совместимость с другими ингредиентами
  compatibility: CompatibilityProfile;
  
  // Описание
  description: IngredientDescription;
}

export interface LocalizedStrings {
  en: string[];
  ru: string[];
}

export interface PotentialIssue {
  concern: SkinConcern;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface SafetyProfile {
  overallRating: number; // 1-10, где 1 лучше
  sources: {
    ewg?: number;
    cir?: string;
    sccs?: string;
  };
  regulatoryStatus: {
    eu: 'allowed' | 'restricted' | 'prohibited';
    us: 'allowed' | 'restricted' | 'prohibited';
    maxConcentration?: string;
  };
  concerns: SafetyConcern[];
  contraindications: string[];
  requiresSunscreen: boolean;
  pregnancySafe: 'yes' | 'no' | 'consult_doctor' | 'unknown';
}

export interface SafetyConcern {
  type: 'irritation' | 'allergy' | 'photosensitivity' | 'other';
  likelihood: 'rare' | 'occasional' | 'common';
  description: string;
}

export interface CompatibilityProfile {
  worksWellWith: CompatibilityEntry[];
  avoidWith: AvoidEntry[];
  synergisticCombos: SynergisticCombo[];
}

export interface CompatibilityEntry {
  ingredientId: string;
  inciName: string;
  reason: string;
}

export interface AvoidEntry extends CompatibilityEntry {
  severity: 'avoid' | 'separate';
}

export interface SynergisticCombo {
  ingredients: string[];
  benefit: string;
}

export interface IngredientDescription {
  short: string;
  detailed: string;
  scientificEvidence: {
    level: EvidenceLevel;
    studies: Study[];
  };
  recommendedConcentration?: {
    min: string;
    optimal: string;
    max: string;
  };
  howToUse: {
    frequency: string;
    timeOfDay: TimeOfDay | 'both';
    tips: string[];
  };
}

export interface Study {
  title: string;
  year: number;
  finding: string;
  url?: string;
}

// ============================================
// ROUTINE
// ============================================

export interface Routine {
  id: string;
  userId: string;
  name: string;
  steps: RoutineStep[];
  createdAt: Date;
  updatedAt: Date;
}

export interface RoutineStep {
  id: string;
  routineId: string;
  timeOfDay: TimeOfDay;
  order: number;
  category: StepCategory;
  productId?: string;
  product?: Product;
  notes?: string;
  frequency: Frequency;
}

// ============================================
// JOURNAL
// ============================================

export interface SkinJournalEntry {
  id: string;
  userId: string;
  date: Date;
  skinCondition: number; // 1-10
  notes?: string;
  
  // Факторы
  factors: JournalFactors;
  
  // Фото (ID для синхронизации, само фото на устройстве)
  photoId?: string;
  
  // Что использовала
  productsUsed: string[];
}

export interface JournalFactors {
  sleepQuality?: number; // 1-10
  stressLevel?: number; // 1-10
  waterIntake?: number; // стаканов
  menstrualCycle?: string;
  weather?: string;
  notes?: string;
}

// ============================================
// REVIEW
// ============================================

export interface ProductReview {
  id: string;
  userId: string;
  productId: string;
  rating: number; // 1-5
  review?: string;
  skinTypeMatch?: boolean;
  wouldRepurchase?: boolean;
  usageDuration?: string;
  createdAt: Date;
}

// ============================================
// PRO (для профессионалов)
// ============================================

export interface Client {
  id: string;
  professionalId: string;
  name: string;
  email?: string;
  phone?: string;
  skinProfile?: Partial<SkinProfile>;
  notes?: string;
  visits: ClientVisit[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientVisit {
  id: string;
  clientId: string;
  date: Date;
  notes?: string;
  recommendations: string[];
  procedures: string[];
}

// ============================================
// AI / RECOMMENDATIONS
// ============================================

export interface RecommendationRequest {
  userProfile: SkinProfile;
  category?: ProductCategory;
  concern?: SkinConcern;
  budgetMax?: number;
  excludeProducts?: string[];
}

export interface Recommendation {
  product: Product;
  score: number;
  reasons: string[];
  warnings: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// ============================================
// OCR / SCANNING
// ============================================

export interface ScanResult {
  type: 'barcode' | 'inci' | 'photo';
  raw: string;
  product?: Product;
  parsedIngredients?: ParsedIngredient[];
  confidence: number;
}

export interface ParsedIngredient {
  name: string;
  position: number;
  matched: boolean;
  ingredientId?: string;
}
