# Contributing to SkinSync

Спасибо за интерес к проекту! 🎉

## Как помочь

### 🐛 Сообщить о баге

1. Проверь, не сообщали ли уже об этом баге в Issues
2. Создай новый Issue с тегом `bug`
3. Опиши:
   - Что ожидалось
   - Что произошло
   - Шаги воспроизведения
   - Версия приложения, устройство, ОС

### 💡 Предложить функцию

1. Создай Issue с тегом `feature`
2. Опиши:
   - Проблему, которую решает функция
   - Как она должна работать
   - Примеры использования

### 📝 Улучшить документацию

- Исправить опечатки
- Добавить примеры
- Улучшить объяснения
- Перевести на другие языки

### 🧴 Добавить продукты в базу

Мы всегда рады помощи в наполнении базы продуктов!

1. Форкни репозиторий
2. Добавь продукт в `database/seeds/products.ts`
3. Создай Pull Request

Формат продукта:
```typescript
{
  name: 'Название продукта',
  brand: 'Бренд',
  category: ProductCategory.SERUM,
  inciList: 'Полный INCI состав...',
  skinTypes: [SkinType.OILY, SkinType.COMBINATION],
  concerns: [SkinConcern.ACNE],
  crueltyFree: true,
  vegan: false,
  price: 1500, // в рублях
  currency: 'RUB',
  volume: '30ml',
}
```

### 💻 Написать код

1. Выбери Issue с тегом `good first issue` или `help wanted`
2. Напиши комментарий, что берёшь задачу
3. Форкни репозиторий
4. Создай ветку от `main`
5. Внеси изменения
6. Создай Pull Request

## Настройка окружения

```bash
# Клонируй форк
git clone https://github.com/YOUR_USERNAME/skinsync.git
cd skinsync

# Установи зависимости
pnpm install

# Настрой .env
cp .env.example .env.local

# Запусти базу данных
docker-compose up -d

# Примени миграции
pnpm db:migrate

# Запусти dev-сервер
pnpm dev
```

## Code Style

- Используем TypeScript
- ESLint + Prettier для форматирования
- Conventional Commits для коммитов

### Conventional Commits

```
feat: добавить сканер штрих-кодов
fix: исправить отображение цены
docs: обновить README
style: отформатировать код
refactor: переписать компонент ProductCard
test: добавить тесты для AI сервиса
chore: обновить зависимости
```

## Pull Request

1. Опиши, что изменилось
2. Привяжи к Issue (если есть)
3. Убедись, что тесты проходят
4. Запроси review

## Вопросы?

- Создай Issue с тегом `question`
- Напиши в Discussions

---

Спасибо, что делаешь SkinSync лучше! 💜
