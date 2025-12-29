/**
 * Seed: Продукты
 * Популярные продукты для MVP (аптечные бренды)
 */

import { PrismaClient, ProductCategory, SkinType, SkinConcern } from '@prisma/client';

type ProductSeed = Parameters<PrismaClient['product']['create']>[0]['data'];

export async function seedProducts(prisma: PrismaClient) {
  // Получаем ID ингредиентов для связей
  const ingredients = await prisma.ingredient.findMany();
  const ingredientMap = new Map(ingredients.map(i => [i.inciName, i.id]));

  const getIngredientId = (inciName: string) => ingredientMap.get(inciName);

  const products: Array<ProductSeed & { ingredientNames?: string[] }> = [
    // ============================================
    // LA ROCHE-POSAY
    // ============================================
    {
      name: 'Effaclar Duo+',
      brand: 'La Roche-Posay',
      category: ProductCategory.MOISTURIZER,
      inciList: 'Aqua, Glycerin, Dimethicone, Isocetyl Stearate, Niacinamide, Silica, Isopropyl Lauroyl Sarcosinate, Sodium Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Piroctone Olamine, Salicylic Acid, Zinc PCA...',
      skinTypes: [SkinType.OILY, SkinType.COMBINATION],
      concerns: [SkinConcern.ACNE, SkinConcern.LARGE_PORES, SkinConcern.OILINESS],
      crueltyFree: false,
      vegan: false,
      price: 1890,
      currency: 'RUB',
      volume: '40ml',
      pricePerMl: 47.25,
      rating: 4.5,
      reviewCount: 2340,
      verified: true,
      source: 'manual',
      ingredientNames: ['GLYCERIN', 'NIACINAMIDE', 'SALICYLIC ACID', 'ZINC PCA'],
    },
    {
      name: 'Toleriane Sensitive',
      brand: 'La Roche-Posay',
      category: ProductCategory.MOISTURIZER,
      inciList: 'Aqua, Glycerin, Squalane, Pentaerythrityl Tetraethylhexanoate, Propanediol, Ammonium Polyacryloyldimethyl Taurate, Ceramide NP, Niacinamide...',
      skinTypes: [SkinType.SENSITIVE, SkinType.DRY, SkinType.NORMAL],
      concerns: [SkinConcern.SENSITIVITY, SkinConcern.REDNESS, SkinConcern.DRYNESS],
      crueltyFree: false,
      vegan: false,
      price: 1590,
      currency: 'RUB',
      volume: '40ml',
      rating: 4.7,
      reviewCount: 1890,
      verified: true,
      ingredientNames: ['GLYCERIN', 'SQUALANE', 'CERAMIDE NP', 'NIACINAMIDE'],
    },
    {
      name: 'Hyalu B5 Serum',
      brand: 'La Roche-Posay',
      category: ProductCategory.SERUM,
      inciList: 'Aqua, Glycerin, Propanediol, Hydroxyethylpiperazine Ethane Sulfonic Acid, Sodium Hyaluronate, Panthenol, Madecassoside...',
      skinTypes: [SkinType.DRY, SkinType.NORMAL, SkinType.SENSITIVE],
      concerns: [SkinConcern.DRYNESS, SkinConcern.DEHYDRATION, SkinConcern.FINE_LINES],
      crueltyFree: false,
      price: 2890,
      currency: 'RUB',
      volume: '30ml',
      rating: 4.6,
      reviewCount: 1567,
      verified: true,
      ingredientNames: ['GLYCERIN', 'HYALURONIC ACID', 'PANTHENOL', 'MADECASSOSIDE'],
    },

    // ============================================
    // CERAVE
    // ============================================
    {
      name: 'Hydrating Cleanser',
      brand: 'CeraVe',
      category: ProductCategory.CLEANSER,
      inciList: 'Aqua, Glycerin, Cetearyl Alcohol, Phenoxyethanol, Stearyl Alcohol, Cetyl Alcohol, PEG-40 Stearate, Behentrimonium Methosulfate, Glyceryl Stearate, Polysorbate 20, Ethylhexylglycerin, Potassium Phosphate, Disodium EDTA, Dipotassium Phosphate, Sodium Lauroyl Lactylate, Ceramide NP, Ceramide AP, Phytosphingosine, Cholesterol, Sodium Hyaluronate, Xanthan Gum, Carbomer, Tocopherol, Ceramide EOP...',
      skinTypes: [SkinType.DRY, SkinType.NORMAL, SkinType.SENSITIVE],
      concerns: [SkinConcern.DRYNESS, SkinConcern.SENSITIVITY],
      crueltyFree: false,
      vegan: false,
      price: 890,
      currency: 'RUB',
      volume: '236ml',
      pricePerMl: 3.77,
      rating: 4.6,
      reviewCount: 3456,
      verified: true,
      ingredientNames: ['GLYCERIN', 'CERAMIDE NP', 'HYALURONIC ACID', 'TOCOPHEROL'],
    },
    {
      name: 'Foaming Cleanser',
      brand: 'CeraVe',
      category: ProductCategory.CLEANSER,
      inciList: 'Aqua, Cocamidopropyl Hydroxysultaine, Glycerin, Sodium Lauroyl Sarcosinate, PEG-150 Pentaerythrityl Tetrastearate, Niacinamide, PEG-6 Caprylic/Capric Glycerides, Sodium Methyl Cocoyl Taurate, Propylene Glycol, Ceramide NP, Ceramide AP, Ceramide EOP, Carbomer, Methylparaben, Sodium Chloride, Sodium Lauroyl Lactylate, Cholesterol, Disodium EDTA, Propylparaben, Citric Acid, Tetrasodium EDTA, Phytosphingosine, Xanthan Gum, Sodium Hyaluronate, Tocopherol...',
      skinTypes: [SkinType.OILY, SkinType.COMBINATION, SkinType.NORMAL],
      concerns: [SkinConcern.OILINESS, SkinConcern.ACNE],
      crueltyFree: false,
      price: 890,
      currency: 'RUB',
      volume: '236ml',
      rating: 4.5,
      reviewCount: 2890,
      verified: true,
      ingredientNames: ['GLYCERIN', 'NIACINAMIDE', 'CERAMIDE NP', 'HYALURONIC ACID'],
    },
    {
      name: 'Moisturizing Lotion',
      brand: 'CeraVe',
      category: ProductCategory.MOISTURIZER,
      inciList: 'Aqua, Glycerin, Caprylic/Capric Triglyceride, Behentrimonium Methosulfate, Cetearyl Alcohol, Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Sodium Lauroyl Lactylate, Sodium Hyaluronate, Tocopherol...',
      skinTypes: [SkinType.DRY, SkinType.NORMAL, SkinType.SENSITIVE],
      concerns: [SkinConcern.DRYNESS],
      crueltyFree: false,
      price: 1290,
      currency: 'RUB',
      volume: '236ml',
      rating: 4.7,
      reviewCount: 4123,
      verified: true,
      ingredientNames: ['GLYCERIN', 'CERAMIDE NP', 'HYALURONIC ACID', 'TOCOPHEROL'],
    },

    // ============================================
    // THE ORDINARY
    // ============================================
    {
      name: 'Niacinamide 10% + Zinc 1%',
      brand: 'The Ordinary',
      category: ProductCategory.SERUM,
      inciList: 'Aqua, Niacinamide, Pentylene Glycol, Zinc PCA, Dimethyl Isosorbide, Tamarindus Indica Seed Gum, Xanthan Gum, Isoceteth-20, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin',
      skinTypes: [SkinType.OILY, SkinType.COMBINATION],
      concerns: [SkinConcern.LARGE_PORES, SkinConcern.OILINESS, SkinConcern.ACNE],
      crueltyFree: true,
      vegan: true,
      price: 690,
      currency: 'RUB',
      volume: '30ml',
      pricePerMl: 23,
      rating: 4.4,
      reviewCount: 5678,
      verified: true,
      ingredientNames: ['NIACINAMIDE', 'ZINC PCA'],
    },
    {
      name: 'Hyaluronic Acid 2% + B5',
      brand: 'The Ordinary',
      category: ProductCategory.SERUM,
      inciList: 'Aqua, Sodium Hyaluronate, Panthenol, Ahnfeltia Concinna Extract, Glycerin, Pentylene Glycol, Propanediol, Sodium Hyaluronate Crosspolymer, Hydrolyzed Sodium Hyaluronate, Phenoxyethanol, Chlorphenesin',
      skinTypes: [SkinType.DRY, SkinType.NORMAL, SkinType.OILY, SkinType.COMBINATION, SkinType.SENSITIVE],
      concerns: [SkinConcern.DRYNESS, SkinConcern.DEHYDRATION],
      crueltyFree: true,
      vegan: true,
      price: 590,
      currency: 'RUB',
      volume: '30ml',
      rating: 4.5,
      reviewCount: 4321,
      verified: true,
      ingredientNames: ['HYALURONIC ACID', 'PANTHENOL', 'GLYCERIN'],
    },
    {
      name: 'Retinol 0.5% in Squalane',
      brand: 'The Ordinary',
      category: ProductCategory.SERUM,
      inciList: 'Squalane, Caprylic/Capric Triglyceride, Retinol, Solanum Lycopersicum (Tomato) Fruit Extract, Simmondsia Chinensis (Jojoba) Seed Oil, BHT',
      skinTypes: [SkinType.NORMAL, SkinType.OILY, SkinType.COMBINATION],
      concerns: [SkinConcern.AGING, SkinConcern.WRINKLES, SkinConcern.ACNE],
      crueltyFree: true,
      vegan: true,
      price: 590,
      currency: 'RUB',
      volume: '30ml',
      rating: 4.3,
      reviewCount: 2345,
      verified: true,
      ingredientNames: ['SQUALANE', 'RETINOL'],
    },
    {
      name: 'Alpha Arbutin 2% + HA',
      brand: 'The Ordinary',
      category: ProductCategory.SERUM,
      inciList: 'Aqua, Alpha-Arbutin, Polyacrylate Crosspolymer-6, Hydrolyzed Sodium Hyaluronate, Propanediol, PPG-26-Buteth-26, PEG-40 Hydrogenated Castor Oil, Lactic Acid, Trisodium Ethylenediamine Disuccinate, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin',
      skinTypes: [SkinType.DRY, SkinType.NORMAL, SkinType.OILY, SkinType.COMBINATION],
      concerns: [SkinConcern.PIGMENTATION, SkinConcern.DARK_SPOTS],
      crueltyFree: true,
      vegan: true,
      price: 790,
      currency: 'RUB',
      volume: '30ml',
      rating: 4.4,
      reviewCount: 1890,
      verified: true,
      ingredientNames: ['ALPHA-ARBUTIN', 'HYALURONIC ACID', 'LACTIC ACID'],
    },
    {
      name: 'Azelaic Acid Suspension 10%',
      brand: 'The Ordinary',
      category: ProductCategory.SERUM,
      inciList: 'Aqua, Isodecyl Neopentanoate, Dimethicone, Azelaic Acid, Dimethicone/Bis-Isobutyl PPG-20 Crosspolymer, Dimethyl Isosorbide, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Polysilicone-11, Isohexadecane, Tocopherol, Polysorbate 60, Trisodium Ethylenediamine Disuccinate, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin',
      skinTypes: [SkinType.OILY, SkinType.COMBINATION, SkinType.NORMAL],
      concerns: [SkinConcern.ACNE, SkinConcern.REDNESS, SkinConcern.PIGMENTATION],
      crueltyFree: true,
      vegan: true,
      price: 790,
      currency: 'RUB',
      volume: '30ml',
      rating: 4.3,
      reviewCount: 1567,
      verified: true,
      ingredientNames: ['AZELAIC ACID', 'TOCOPHEROL'],
    },

    // ============================================
    // BIODERMA
    // ============================================
    {
      name: 'Sensibio H2O',
      brand: 'Bioderma',
      category: ProductCategory.CLEANSER,
      inciList: 'Aqua, PEG-6 Caprylic/Capric Glycerides, Fructooligosaccharides, Mannitol, Xylitol, Rhamnose, Cucumis Sativus Fruit Extract, Propylene Glycol, Cetrimonium Bromide, Disodium EDTA',
      skinTypes: [SkinType.SENSITIVE, SkinType.DRY, SkinType.NORMAL],
      concerns: [SkinConcern.SENSITIVITY],
      crueltyFree: false,
      price: 1490,
      currency: 'RUB',
      volume: '250ml',
      rating: 4.8,
      reviewCount: 6789,
      verified: true,
      ingredientNames: [],
    },
    {
      name: 'Sebium Pore Refiner',
      brand: 'Bioderma',
      category: ProductCategory.SERUM,
      inciList: 'Aqua, Glycerin, Methyl Methacrylate Crosspolymer, Dimethicone, Isohexadecane, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Salicylic Acid, Zinc Gluconate, Ginkgo Biloba Leaf Extract, Sodium Hydroxide, Polysorbate 80, Xanthan Gum, Bakuchiol...',
      skinTypes: [SkinType.OILY, SkinType.COMBINATION],
      concerns: [SkinConcern.LARGE_PORES, SkinConcern.OILINESS],
      crueltyFree: false,
      price: 1890,
      currency: 'RUB',
      volume: '30ml',
      rating: 4.2,
      reviewCount: 890,
      verified: true,
      ingredientNames: ['GLYCERIN', 'SALICYLIC ACID', 'BAKUCHIOL'],
    },

    // ============================================
    // COSRX (K-beauty)
    // ============================================
    {
      name: 'Advanced Snail 96 Mucin Power Essence',
      brand: 'COSRX',
      category: ProductCategory.SERUM,
      inciList: 'Snail Secretion Filtrate, Betaine, Butylene Glycol, 1,2-Hexanediol, Sodium Hyaluronate, Panthenol, Arginine, Allantoin, Ethyl Hexanediol, Sodium Polyacrylate, Carbomer, Phenoxyethanol',
      skinTypes: [SkinType.DRY, SkinType.NORMAL, SkinType.COMBINATION, SkinType.SENSITIVE],
      concerns: [SkinConcern.DRYNESS, SkinConcern.DULLNESS, SkinConcern.FINE_LINES],
      crueltyFree: true,
      vegan: false,
      price: 1490,
      currency: 'RUB',
      volume: '100ml',
      pricePerMl: 14.9,
      rating: 4.6,
      reviewCount: 4567,
      verified: true,
      ingredientNames: ['HYALURONIC ACID', 'PANTHENOL', 'ALLANTOIN'],
    },
    {
      name: 'BHA Blackhead Power Liquid',
      brand: 'COSRX',
      category: ProductCategory.EXFOLIATOR,
      inciList: 'Salix Alba (Willow) Bark Water, Butylene Glycol, Betaine Salicylate, Niacinamide, 1,2-Hexanediol, Arginine, Panthenol, Sodium Hyaluronate, Xanthan Gum, Ethyl Hexanediol',
      skinTypes: [SkinType.OILY, SkinType.COMBINATION],
      concerns: [SkinConcern.ACNE, SkinConcern.LARGE_PORES, SkinConcern.OILINESS],
      crueltyFree: true,
      vegan: true,
      price: 1590,
      currency: 'RUB',
      volume: '100ml',
      rating: 4.5,
      reviewCount: 3456,
      verified: true,
      ingredientNames: ['SALICYLIC ACID', 'NIACINAMIDE', 'PANTHENOL', 'HYALURONIC ACID'],
    },
    {
      name: 'Low pH Good Morning Gel Cleanser',
      brand: 'COSRX',
      category: ProductCategory.CLEANSER,
      inciList: 'Aqua, Cocamidopropyl Betaine, Sodium Lauroyl Methyl Isethionate, Polysorbate 20, Styrax Japonicus Branch/Fruit/Leaf Extract, Butylene Glycol, Saccharomyces Ferment, Cryptomeria Japonica Leaf Extract, Nelumbo Nucifera Leaf Extract, Pinus Palustris Leaf Extract, Ulmus Davidiana Root Extract, Oenothera Biennis (Evening Primrose) Flower Extract, Pueraria Lobata Root Extract, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Allantoin, Betaine Salicylate, Citric Acid, Ethylhexylglycerin, 1,2-Hexanediol, Trisodium Ethylenediamine Disuccinate, Sodium Chloride, Phenoxyethanol',
      skinTypes: [SkinType.OILY, SkinType.COMBINATION, SkinType.SENSITIVE],
      concerns: [SkinConcern.ACNE, SkinConcern.SENSITIVITY],
      crueltyFree: true,
      vegan: true,
      price: 890,
      currency: 'RUB',
      volume: '150ml',
      rating: 4.5,
      reviewCount: 2890,
      verified: true,
      ingredientNames: ['ALLANTOIN', 'SALICYLIC ACID'],
    },

    // ============================================
    // SPF
    // ============================================
    {
      name: 'Anthelios UVMune 400 Invisible Fluid SPF50+',
      brand: 'La Roche-Posay',
      category: ProductCategory.SUNSCREEN,
      inciList: 'Aqua, Alcohol Denat., Diisopropyl Sebacate, Glycerin, Ethylhexyl Salicylate, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Silica, Butyl Methoxydibenzoylmethane, Ethylhexyl Triazone, Diethylamino Hydroxybenzoyl Hexyl Benzoate, C12-22 Alkyl Acrylate/Hydroxyethylacrylate Copolymer, Drometrizole Trisiloxane, Tocopherol...',
      skinTypes: [SkinType.OILY, SkinType.COMBINATION, SkinType.NORMAL],
      concerns: [],
      crueltyFree: false,
      price: 1890,
      currency: 'RUB',
      volume: '50ml',
      rating: 4.7,
      reviewCount: 2345,
      verified: true,
      ingredientNames: ['GLYCERIN', 'TOCOPHEROL'],
    },
    {
      name: 'Hyaluronic Acid Watery Sun Gel SPF50+',
      brand: 'ISNTREE',
      category: ProductCategory.SUNSCREEN,
      inciList: 'Water, Dibutyl Adipate, Propanediol, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone, Polymethylsilsesquioxane, Niacinamide, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Diethylhexyl Butamido Triazone, Sodium Hyaluronate, Centella Asiatica Extract...',
      skinTypes: [SkinType.DRY, SkinType.NORMAL, SkinType.COMBINATION, SkinType.SENSITIVE],
      concerns: [SkinConcern.DEHYDRATION],
      crueltyFree: true,
      vegan: true,
      price: 1390,
      currency: 'RUB',
      volume: '50ml',
      rating: 4.6,
      reviewCount: 1890,
      verified: true,
      ingredientNames: ['NIACINAMIDE', 'HYALURONIC ACID', 'CENTELLA ASIATICA EXTRACT'],
    },
  ];

  // Создаём продукты и связи с ингредиентами
  for (const productData of products) {
    const { ingredientNames, ...productFields } = productData;
    
    const product = await prisma.product.create({
      data: productFields,
    });

    // Создаём связи с ингредиентами
    if (ingredientNames && ingredientNames.length > 0) {
      for (let i = 0; i < ingredientNames.length; i++) {
        const ingredientId = getIngredientId(ingredientNames[i]);
        if (ingredientId) {
          await prisma.productIngredient.create({
            data: {
              productId: product.id,
              ingredientId,
              position: i + 1,
            },
          });
        }
      }
    }

    console.log(`  ✓ ${product.brand} - ${product.name}`);
  }

  console.log(`\n  Загружено ${products.length} продуктов`);
}
