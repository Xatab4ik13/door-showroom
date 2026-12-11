export type Category =
  | 'mezhkomnatnye'
  | 'vhodnye'
  | 'furnitura'
  | 'peregorodki'
  | 'sistemy-otkryvaniya';

export type SubCategory = string;

export type Tag = 'popular' | 'new' | 'sale';

export interface SubCategoryDef {
  key: string;
  label: string;
  backendSlug?: string;
  children?: { key: string; label: string; backendSlug?: string }[];
}

export interface CategoryDef {
  key: Category | 'all';
  label: string;
  subcategories?: SubCategoryDef[];
}

export const categories: CategoryDef[] = [
  { key: 'all', label: 'Все товары' },
  {
    key: 'mezhkomnatnye',
    label: 'Межкомнатные двери',
    subcategories: [
      { key: 'massiv', label: 'Массив', backendSlug: 'massiv' },
      { key: 'emal', label: 'Эмаль', backendSlug: 'dvercom-cat-12' },
      { key: 'ekoshpon', label: 'Экошпон / ПВХ', backendSlug: 'dvercom-cat-14' },
      { key: 'shpon', label: 'Шпон', backendSlug: 'dvercom-cat-13' },
      { key: 'dlya-stroyki', label: 'Для стройки', backendSlug: 'dvercom-cat-10' },
      { key: 'tekona', label: 'Текона', backendSlug: 'dvercom-cat-11' },
    ],
  },
  {
    key: 'vhodnye',
    label: 'Входные двери',
    subcategories: [
      { key: 'smenniye-paneli', label: 'Со сменными панелями', backendSlug: 'dvercom-cat-20' },
      { key: 'gotovye-vhodnye', label: 'Готовые входные', backendSlug: 'dvercom-cat-21' },
      { key: 'metallicheskie', label: 'Металлические', backendSlug: 'dvercom-cat-22' },
      { key: 'biometricheskiy-zamok', label: 'С биометрическим замком', backendSlug: 'biometricheskiy-zamok' },
    ],
  },
  { key: 'peregorodki', label: 'Перегородки' },
  {
    key: 'furnitura',
    label: 'Фурнитура',
    subcategories: [
      {
        key: 'ruchki',
        label: 'Ручки',
        children: [
          { key: 'ruchki-kvadratnaya', label: 'На квадратной розетке' },
          { key: 'ruchki-kruglaya', label: 'На круглой розетке' },
          { key: 'ruchki-kruglye', label: 'Круглые' },
          { key: 'ruchki-kupe', label: 'Для купе' },
        ],
      },
      { key: 'zamki', label: 'Замки', backendSlug: 'dvercom-cat-30' },
      { key: 'nakladki', label: 'Накладки под цилиндр', backendSlug: 'dvercom-cat-31' },
      { key: 'zavertki', label: 'Завёртки / цилиндры', backendSlug: 'dvercom-cat-35' },
      { key: 'mekhanizmy', label: 'Механизмы' },
      { key: 'rigeli', label: 'Ригеля' },
      { key: 'ogranichiteli', label: 'Ограничители' },
      { key: 'dovodchiki', label: 'Доводчики' },
      {
        key: 'petli',
        label: 'Петли',
        backendSlug: 'dvercom-cat-32',
        children: [
          { key: 'petli-universalnye', label: 'Универсальные' },
          { key: 'petli-skrytye', label: 'Скрытые' },
          { key: 'petli-babochki', label: 'Бабочки' },
          { key: 'petli-kartochnaya', label: 'Карточная' },
        ],
      },
      { key: 'fiksatory', label: 'Сантехнические фиксаторы', backendSlug: 'dvercom-cat-34' },
      { key: 'ruchki-dvernye', label: 'Ручки дверные', backendSlug: 'dvercom-cat-33' },
    ],
  },
];

export const tagFilters: { key: Tag | 'all'; label: string }[] = [
  { key: 'all', label: 'Все' },
  { key: 'popular', label: 'Популярное' },
  { key: 'new', label: 'Новинки' },
  { key: 'sale', label: 'Скидки' },
];

export const materials = [
  'МДФ',
  'Экошпон',
  'Эмаль',
  'Шпон',
  'Массив',
  'Стекло',
  'ПВХ',
];

export const finishes = [
  'Белый',
  'Серый',
  'Венге',
  'Дуб',
  'Чёрный',
  'Песочный',
  'Натуральный',
];

export interface CatalogProduct {
  id: string;
  name: string;
  category: Category;
  subcategory?: string;
  tags: Tag[];
  price: number;
  oldPrice?: number;
  image: string;
  material: string;
  finish: string;
  manufacturer: string;
  colors: string[];
}
