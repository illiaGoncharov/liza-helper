# Дизайн-система SkinSync

## Философия дизайна

### Принципы

1. **Нейтральность** — не "для девочек", не "для мальчиков", для людей
2. **Чистота** — минимализм, фокус на контенте
3. **Доверие** — экспертный, но не холодный
4. **Доступность** — a11y по умолчанию
5. **Последовательность** — единый язык на всех платформах

### Тон дизайна

- Современный, но не модный (не устареет через год)
- Профессиональный, но дружелюбный
- Научный, но понятный
- Премиальный, но не пафосный

---

## Цветовая палитра

### Основные цвета

```typescript
// packages/ui/src/theme/colors.ts

export const colors = {
  // === БАЗА ===
  
  // Фон
  background: {
    primary: '#FAFAFA',      // Основной фон (светлый режим)
    secondary: '#FFFFFF',     // Карточки, поверхности
    tertiary: '#F5F5F5',      // Разделители, неактивные области
  },
  
  // Текст
  text: {
    primary: '#1A1A1A',       // Основной текст
    secondary: '#6B6B6B',     // Вторичный текст
    tertiary: '#9CA3AF',      // Подсказки, неактивный
    inverse: '#FFFFFF',       // На тёмном фоне
  },
  
  // === БРЕНД ===
  
  // Основной акцент — мягкий индиго (нейтральный, не гендерный)
  primary: {
    50: '#EEF2FF',
    100: '#E0E7FF',
    200: '#C7D2FE',
    300: '#A5B4FC',
    400: '#818CF8',
    500: '#6366F1',           // Основной
    600: '#4F46E5',
    700: '#4338CA',
    800: '#3730A3',
    900: '#312E81',
  },
  
  // Вторичный — тёплый бежево-коричневый (натуральность, кожа)
  secondary: {
    50: '#FDFCFB',
    100: '#F9F5F0',
    200: '#F0E6D8',
    300: '#E4D4BE',
    400: '#D4BC9A',
    500: '#C4A47A',           // Основной
    600: '#A88B5F',
    700: '#8A704A',
    800: '#6D5939',
    900: '#5A4930',
  },
  
  // === РЕЙТИНГИ ===
  
  // Светофор, но мягкий
  rating: {
    excellent: '#10B981',     // Изумрудный — отлично
    good: '#6EE7B7',          // Светло-зелёный — хорошо
    okay: '#FCD34D',          // Янтарный — нормально
    caution: '#FB923C',       // Оранжевый — с осторожностью
    avoid: '#EF4444',         // Красный — избегать
  },
  
  // === ТИПЫ КОЖИ ===
  
  skinType: {
    dry: '#93C5FD',           // Голубой — сухая
    oily: '#FCD34D',          // Жёлтый — жирная
    combination: '#A78BFA',   // Фиолетовый — комбинированная
    sensitive: '#FDA4AF',     // Розовый — чувствительная
    normal: '#86EFAC',        // Зелёный — нормальная
  },
  
  // === ФУНКЦИОНАЛЬНЫЕ ===
  
  functional: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
  
  // === ПРОЗРАЧНЫЕ ===
  
  overlay: {
    light: 'rgba(255, 255, 255, 0.9)',
    dark: 'rgba(0, 0, 0, 0.5)',
  },
};

// Тёмная тема
export const darkColors = {
  background: {
    primary: '#0F0F0F',
    secondary: '#1A1A1A',
    tertiary: '#262626',
  },
  text: {
    primary: '#FAFAFA',
    secondary: '#A1A1A1',
    tertiary: '#6B6B6B',
    inverse: '#1A1A1A',
  },
  // Остальные цвета остаются теми же или слегка корректируются
  primary: colors.primary,
  secondary: colors.secondary,
  rating: colors.rating,
  skinType: colors.skinType,
  functional: colors.functional,
};
```

### Использование цветов

```
✅ Правильно:
- primary.500 для кнопок и акцентов
- rating.excellent для высокого скора
- text.secondary для подписей

❌ Неправильно:
- Ярко-розовый для "женственности"
- Случайные цвета для акцентов
- Красный для обычных элементов
```

---

## Типографика

### Шрифты

```typescript
// packages/ui/src/theme/typography.ts

export const fonts = {
  // Основной шрифт — Inter для UI
  // Читаемый, современный, нейтральный, отличный для интерфейсов
  sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  
  // Моноширинный — для INCI названий, кода
  mono: '"JetBrains Mono", "SF Mono", Consolas, monospace',
};

export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
};

export const fontWeights = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

export const lineHeights = {
  tight: 1.25,
  normal: 1.5,
  relaxed: 1.75,
};

// Готовые стили текста
export const textStyles = {
  // Заголовки
  h1: {
    fontFamily: fonts.sans,
    fontSize: fontSizes['3xl'],
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.tight,
  },
  h2: {
    fontFamily: fonts.sans,
    fontSize: fontSizes['2xl'],
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
  },
  h3: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
  },
  
  // Параграфы
  body: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.normal,
    lineHeight: lineHeights.normal,
  },
  bodySmall: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.normal,
    lineHeight: lineHeights.normal,
  },
  
  // Специальные
  label: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.tight,
  },
  caption: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.normal,
    lineHeight: lineHeights.normal,
  },
  inci: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.normal,
    lineHeight: lineHeights.normal,
  },
};
```

---

## Пространство и сетка

```typescript
// packages/ui/src/theme/spacing.ts

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
};

export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

// Сетка для карточек
export const grid = {
  gutter: spacing[4],      // 16px между элементами
  margin: spacing[4],      // 16px отступы от краёв экрана
  columns: 12,
};
```

---

## Тени и эффекты

```typescript
// packages/ui/src/theme/shadows.ts

export const shadows = {
  none: 'none',
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
};
```

---

## Иконки

### Стиль

- **Набор:** Lucide Icons (бесплатный, открытый, консистентный)
- **Стиль:** Line icons (outline)
- **Размеры:** 16px, 20px, 24px
- **Толщина линии:** 1.5px

### Основные иконки

```typescript
// packages/ui/src/components/Icon/icons.ts

import {
  Scan,           // Сканирование
  Search,         // Поиск
  Home,           // Главная
  User,           // Профиль
  Sun,            // Утро
  Moon,           // Вечер
  Heart,          // Избранное
  Star,           // Рейтинг
  Plus,           // Добавить
  Check,          // Готово
  X,              // Закрыть
  ChevronRight,   // Переход
  AlertTriangle,  // Предупреждение
  Info,           // Информация
  Droplets,       // Увлажнение
  Sparkles,       // Сияние
  Shield,         // Защита (SPF)
  Leaf,           // Эко/Веган
  Rabbit,         // Cruelty-free
  Calendar,       // Дневник
  Camera,         // Фото
  BarChart,       // Статистика
  Settings,       // Настройки
} from 'lucide-react-native';
```

---

## Компоненты

### Кнопки

```typescript
// packages/ui/src/components/Button/Button.tsx

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'danger';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

// Стили
const buttonStyles = {
  primary: {
    background: colors.primary[500],
    color: colors.text.inverse,
    hover: colors.primary[600],
  },
  secondary: {
    background: colors.background.tertiary,
    color: colors.text.primary,
    border: `1px solid ${colors.primary[200]}`,
  },
  ghost: {
    background: 'transparent',
    color: colors.primary[500],
  },
  danger: {
    background: colors.functional.error,
    color: colors.text.inverse,
  },
};

const sizeStyles = {
  sm: { height: 32, paddingHorizontal: 12, fontSize: 14 },
  md: { height: 44, paddingHorizontal: 16, fontSize: 16 },
  lg: { height: 52, paddingHorizontal: 24, fontSize: 18 },
};
```

### Карточка продукта

```
┌─────────────────────────────────────────────┐
│  ┌───────────┐                              │
│  │           │  La Roche-Posay              │
│  │   ФОТО    │  ═══════════════════════     │
│  │           │  Effaclar Duo+               │
│  └───────────┘                              │
│                                             │
│  ★ 4.5  •  1,890 ₽  •  40 мл                │
│                                             │
│  ┌─────────────────────────────────────┐    │
│  │ 🟢 85  Подходит вам                 │    │
│  │     Жирная кожа • Акне              │    │
│  └─────────────────────────────────────┘    │
│                                             │
│  Ключевые ингредиенты:                      │
│  ✓ Ниацинамид                               │
│  ✓ Салициловая кислота                      │
│  ⚠ Отдушка                                  │
│                                             │
│  🐰 Cruelty-free                            │
│                                             │
│  ┌─────────────┐  ┌─────────────────────┐   │
│  │ В рутину    │  │ Где купить →        │   │
│  └─────────────┘  └─────────────────────┘   │
└─────────────────────────────────────────────┘
```

```typescript
// packages/ui/src/components/ProductCard/ProductCard.tsx

interface ProductCardProps {
  product: Product;
  userScore?: number;        // Персональный скор (если есть профиль)
  highlights?: Highlight[];  // Ключевые ингредиенты
  compact?: boolean;         // Компактный вид для списков
}
```

### Рейтинг-бейдж

```typescript
// packages/ui/src/components/RatingBadge/RatingBadge.tsx

interface RatingBadgeProps {
  score: number;  // 0-100
  size: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

function getRatingColor(score: number): string {
  if (score >= 80) return colors.rating.excellent;
  if (score >= 60) return colors.rating.good;
  if (score >= 40) return colors.rating.okay;
  if (score >= 20) return colors.rating.caution;
  return colors.rating.avoid;
}

function getRatingLabel(score: number): string {
  if (score >= 80) return 'Отлично подходит';
  if (score >= 60) return 'Хороший выбор';
  if (score >= 40) return 'Подойдёт';
  if (score >= 20) return 'С осторожностью';
  return 'Не рекомендуем';
}
```

### Ингредиент-чип

```typescript
// packages/ui/src/components/IngredientChip/IngredientChip.tsx

interface IngredientChipProps {
  ingredient: {
    name: string;
    type: 'good' | 'neutral' | 'caution' | 'avoid';
  };
  onPress?: () => void;
}

// Визуал:
// ✓ Ниацинамид     — зелёный
// • Глицерин        — серый
// ⚠ Отдушка        — оранжевый
// ✗ [Аллерген]     — красный
```

### Карточка рутины

```
┌─────────────────────────────────────────────┐
│  ☀️  УТРО                        изменить   │
├─────────────────────────────────────────────┤
│                                             │
│  1. Очищение                                │
│     ┌────────┐                              │
│     │ 🧴     │  CeraVe Foaming Cleanser    │
│     └────────┘                              │
│                                             │
│  2. Тоник                                   │
│     ┌────────┐                              │
│     │        │  + Добавить продукт          │
│     └────────┘                              │
│                                             │
│  3. Сыворотка                               │
│     ┌────────┐                              │
│     │ 💧     │  The Ordinary Niacinamide   │
│     └────────┘                              │
│                                             │
│  4. Увлажнение                              │
│     ┌────────┐                              │
│     │ 🫧     │  La Roche-Posay Toleriane   │
│     └────────┘                              │
│                                             │
│  5. SPF                                     │
│     ┌────────┐                              │
│     │ ☀️     │  ISNTREE Hyaluronic SPF50   │
│     └────────┘                              │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Анимации

```typescript
// packages/ui/src/theme/animations.ts

export const durations = {
  fast: 150,
  normal: 300,
  slow: 500,
};

export const easings = {
  easeOut: [0.0, 0.0, 0.2, 1],
  easeIn: [0.4, 0.0, 1, 1],
  easeInOut: [0.4, 0.0, 0.2, 1],
  spring: { damping: 20, stiffness: 300 },
};

// Используем Reanimated для анимаций
```

---

## Доступность (a11y)

### Контраст

- Текст на фоне: минимум 4.5:1
- Крупный текст: минимум 3:1
- Интерактивные элементы: видимый фокус

### Touch targets

- Минимальный размер: 44×44 px
- Расстояние между элементами: минимум 8px

### Screen readers

- Все изображения имеют alt/accessibilityLabel
- Интерактивные элементы имеют роли
- Порядок фокуса логичный

---

## Темная тема

Поддерживаем тёмную тему через:
- Системные настройки (по умолчанию)
- Переключатель в настройках

```typescript
// packages/ui/src/hooks/useTheme.ts

export function useTheme() {
  const colorScheme = useColorScheme();  // 'light' | 'dark'
  const [userPreference, setUserPreference] = useState<'system' | 'light' | 'dark'>('system');
  
  const theme = useMemo(() => {
    if (userPreference === 'system') {
      return colorScheme === 'dark' ? darkColors : colors;
    }
    return userPreference === 'dark' ? darkColors : colors;
  }, [colorScheme, userPreference]);
  
  return { theme, setUserPreference };
}
```

---

## Breakpoints (для Web)

```typescript
export const breakpoints = {
  sm: 640,    // Телефоны
  md: 768,    // Планшеты
  lg: 1024,   // Ноутбуки
  xl: 1280,   // Десктопы
};
```

---

## Figma

Дизайн-система в Figma: `[ссылка будет добавлена]`

Содержит:
- Все цвета и стили
- Компоненты с вариантами
- Примеры экранов
- Иконки
