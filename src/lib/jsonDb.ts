import { promises as fs } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

import { COLLECTIONS_TYPES } from '@/constants/collections';

interface AddOptions {
  uniqueFields?: string[];
  ids?: string[];
}

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// Читання всіх даних
export async function readDB<T = any>(): Promise<T> {
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

// Запис нових даних
export async function writeDB(data: any): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// Додавання елемента в масив
/**
 * Додає новий елемент у вкладену колекцію будь-якої глибини.
 * @param collection Наприклад: "users.profiles.images"
 * @param item Об'єкт, який потрібно додати
 * @param options ids — масив id для пошуку на кожному рівні, наприклад ["userId", "profileId"]
 */
export async function addToCollection<T extends Record<string, any>>(
  collection: string,
  item: T,
  options: AddOptions = {}
) {
  const db = await readDB();
  const newItem = addIdToItem(item);
  const keys = collection.split('.');

  let current: any = db;
  let parent: any = null;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    if (options.ids && options.ids[i]) {
      const id = options.ids[i];

      if (!Array.isArray(current[key])) {
        throw new Error(`"${keys.slice(0, i + 1).join('.')}" не є масивом`);
      }

      const found = current[key].find((el: any) => el.id === id);
      if (!found) {
        throw new Error(`Елемент із id="${id}" не знайдено у "${keys.slice(0, i + 1).join('.')}"`);
      }
      parent = current[key];
      current = found;
    } else {
      if (i === keys.length - 1) {
        current[key] = current[key] || [];
      } else {
        current[key] = current[key] || [];
      }
      parent = current;
      current = current[key];
    }
  }

  if (options.uniqueFields?.length) {
    for (const field of options.uniqueFields) {
      if (current.some((el: T) => el[field] === item[field])) {
        throw new Error(`Запис із таким значенням поля "${field}" вже існує: ${item[field]}`);
      }
    }
  }

  current.push(newItem);
  await writeDB(db);
  return newItem;
}

// Отримати всі елементи колекції
export interface GetOptions {
  ids?: string[]; // шлях до конкретного елемента по id
  filter?: Record<string, any>; // поля для пошуку
  page?: number; // номер сторінки (1-based)
  pageSize?: number; // кількість елементів на сторінку
}

export async function getCollection<T extends Record<string, any>>(
  collection: string,
  options: GetOptions = {}
): Promise<T[]> {
  const db = await readDB();
  const keys = collection.split('.');

  let current: any = db;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    if (!current[key]) {
      return []; // якщо шляху немає — повертаємо порожній масив
    }

    if (options.ids && options.ids[i]) {
      const id = options.ids[i];
      if (!Array.isArray(current[key])) {
        throw new Error(`"${keys.slice(0, i + 1).join('.')}" не є масивом`);
      }
      const found = current[key].find((el: any) => el.id === id);
      if (!found) {
        return [];
      }
      current = found;
    } else {
      current = current[key];
    }
  }

  if (!Array.isArray(current)) {
    throw new Error(`"${collection}" не є масивом`);
  }

  let result = current as T[];

  // застосовуємо фільтр
  if (options.filter) {
    result = result.filter((item) => {
      return Object.entries(options.filter!).every(([key, value]) => item[key] === value);
    });
  }

  // застосовуємо пагінацію
  if (options.page && options.pageSize) {
    const start = (options.page - 1) * options.pageSize;
    const end = start + options.pageSize;
    result = result.slice(start, end);
  }

  return result;
}
// Знайти елемент за умовою
export async function findOne<T = any>(
  collection: COLLECTIONS_TYPES,
  predicate: (item: T) => boolean
): Promise<T | undefined> {
  const data = await getCollection<T>(collection);
  return data.find(predicate);
}

// Видалити елемент
export async function removeFromCollection(
  collection: COLLECTIONS_TYPES,
  predicate: (item: string) => boolean
) {
  const db = await readDB();
  db[collection] = (db[collection] || []).filter((item: any) => !predicate(item));
  await writeDB(db);
}
// Оновити елемент
export async function updateCollectionItem(
  collection: COLLECTIONS_TYPES,
  predicate: (item: any) => boolean,
  update: Partial<any>
) {
  const db = await readDB();
  db[collection] = (db[collection] || []).map((item: any) =>
    predicate(item) ? { ...item, ...update } : item
  );
  await writeDB(db);
}

// Перевірити чи існує елемент
export async function exists<T = any>(
  collection: COLLECTIONS_TYPES,
  predicate: (item: T) => boolean
): Promise<boolean> {
  const data = await getCollection<T>(collection);
  return data.some(predicate);
}

// Ініціалізація бази даних (створення файлу, якщо не існує)
export async function initDB(initialData: any = {}) {
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await writeDB(initialData);
  } finally {
    return {};
  }
}

// Додавти ID до об'єкта
const addIdToItem: any = (item: object) => {
  const uniqueId = uuidv4();
  const newItem = {
    id: uniqueId,
    ...item,
  };
  return newItem;
};
