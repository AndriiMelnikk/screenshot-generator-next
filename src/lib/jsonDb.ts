import { promises as fs } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

import { COLLECTIONS_TYPES } from '@/constants/collections';

interface AddOptions {
  uniqueFields?: string[];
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
export async function addToCollection<T extends Record<string, any>>(
  collection: COLLECTIONS_TYPES,
  item: T,
  options: AddOptions = {}
) {
  const db = await readDB();
  const newItem = addIdToItem(item);
  db[collection] = db[collection] || [];
  if (options.uniqueFields?.length) {
    for (const field of options.uniqueFields) {
      const exists = db[collection].some((el: T) => el[field] === item[field]);
      if (exists) {
        throw new Error(`Запис із таким значенням поля "${field}" вже існує: ${item[field]}`);
      }
    }
  }
  db[collection].push(newItem);
  await writeDB(db);
  return newItem;
}

// Отримати всі елементи колекції
export async function getCollection<T = any>(collection: COLLECTIONS_TYPES): Promise<T[]> {
  const db = await readDB();
  return db[collection] || [];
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
