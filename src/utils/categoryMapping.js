// Map frontend categories to backend enums
export const CATEGORY_MAP = {
  PETS: {
    name: 'Pets',
    subcategories: [
      { label: 'Dogs', value: 'PET_FOOD', type: 'dogs' },
      { label: 'Cats', value: 'PET_FOOD', type: 'cats' },
      { label: 'Birds', value: 'PET_FOOD', type: 'birds' },
      { label: 'Small Animals', value: 'PET_FOOD', type: 'small_animals' },
      { separator: true },
      { label: 'Pet Food', value: 'PET_FOOD' },
      { label: 'Accessories & Toys', value: 'PET_TOYS' },
      { label: 'Medicine & Health', value: 'PET_MEDICINE' },
      { label: 'Grooming & Care', value: 'PET_GROOMING' },
    ]
  },
  PLANTS: {
    name: 'Plants',
    subcategories: [
      { label: 'Indoor Plants', value: 'PLANT_INDOOR' },
      { label: 'Outdoor Plants', value: 'PLANT_OUTDOOR' },
      { label: 'Flowering Plants', value: 'PLANT_FLOWERING' },
      { label: 'Succulents', value: 'PLANT_SUCCULENTS' },
      { separator: true },
      { label: 'Plant Care & Medicine', isHeader: true },
      { label: 'Fertilizers', value: 'PLANT_FERTILIZER' },
      { label: 'Pest Control', value: 'PLANT_PEST_CONTROL' },
      { separator: true },
      { label: 'Accessories', isHeader: true },
      { label: 'Pots', value: 'PLANT_POTS' },
      { label: 'Soil', value: 'PLANT_SOIL' },
      { label: 'Tools', value: 'PLANT_TOOLS' },
    ]
  },
  AQUATIC: {
    name: 'Aquatic',
    subcategories: [
      { label: 'Freshwater Fish', value: 'AQUATIC_FISH_FRESHWATER' },
      { label: 'Saltwater Fish', value: 'AQUATIC_FISH_SALTWATER' },
      { label: 'Invertebrates', value: 'AQUATIC_INVERTEBRATES' },
      { separator: true },
      { label: 'Aquatic Food', value: 'AQUATIC_FOOD' },
      { label: 'Aquariums & Accessories', isHeader: true },
      { label: 'Tanks', value: 'AQUATIC_AQUARIUM' },
      { label: 'Filters', value: 'AQUATIC_FILTER' },
      { label: 'Decor', value: 'AQUATIC_DECOR' },
      { separator: true },
      { label: 'Water Care & Medicine', value: 'AQUATIC_WATER_CARE' },
    ]
  }
};

// Build product URL with filters
export const buildProductUrl = (category, subcategory) => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (subcategory) params.append('subcategory', subcategory);
  return `/products?${params.toString()}`;
};
