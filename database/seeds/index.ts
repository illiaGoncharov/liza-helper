/**
 * SkinSync Database Seeds
 * Начальные данные для базы
 */

import { PrismaClient } from '@prisma/client';
import { seedIngredients } from './ingredients';
import { seedProducts } from './products';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Начинаем заполнение базы данных...\n');

  // Очищаем в правильном порядке (из-за foreign keys)
  console.log('🧹 Очищаем существующие данные...');
  await prisma.productIngredient.deleteMany();
  await prisma.routineStep.deleteMany();
  await prisma.routine.deleteMany();
  await prisma.productReview.deleteMany();
  await prisma.savedProduct.deleteMany();
  await prisma.skinJournalEntry.deleteMany();
  await prisma.clientVisit.deleteMany();
  await prisma.client.deleteMany();
  await prisma.skinProfile.deleteMany();
  await prisma.product.deleteMany();
  await prisma.ingredient.deleteMany();
  await prisma.user.deleteMany();

  // Заполняем
  console.log('\n📦 Загружаем ингредиенты...');
  await seedIngredients(prisma);

  console.log('\n🧴 Загружаем продукты...');
  await seedProducts(prisma);

  console.log('\n✅ База данных успешно заполнена!');
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении базы:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
