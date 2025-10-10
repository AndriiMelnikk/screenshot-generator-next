import { promises as fs } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

interface AddOptions {
  uniqueFields?: string[];
  ids?: string[];
}

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// Читання всіх даних
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function readDB<T = any>(): Promise<T> {
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

// Запис нових даних (атомарно через тимчасовий файл)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function writeDB(data: any): Promise<void> {
  const tmpPath = DB_PATH + '.tmp';
  const json = JSON.stringify(data, null, 2);
  await fs.writeFile(tmpPath, json, 'utf-8');
  await fs.rename(tmpPath, DB_PATH);
}

// Додавання елемента в масив
/**
 * Додає новий елемент у вкладену колекцію будь-якої глибини.
 * @param collection Наприклад: "users.profiles.images"
 * @param item Об'єкт, який потрібно додати
 * @param options ids — масив id для пошуку на кожному рівні, наприклад ["userId", "profileId"]
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function addToCollection<T extends Record<string, any>>(
  collection: string,
  item: T,
  options: AddOptions = {}
) {
  const db = await readDB();
  const newItem = addIdToItem(item);
  const keys = collection.split('.');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = db;
  // let parent: any = null;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    if (options.ids && options.ids[i]) {
      const id = options.ids[i];

      if (!Array.isArray(current[key])) {
        throw new Error(`"${keys.slice(0, i + 1).join('.')}" не є масивом`);
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const found = current[key].find((el: any) => el.id === id);
      if (!found) {
        throw new Error(`Елемент із id="${id}" не знайдено у "${keys.slice(0, i + 1).join('.')}"`);
      }
      // parent = current[key];
      current = found;
    } else {
      if (i === keys.length - 1) {
        current[key] = current[key] || [];
      } else {
        current[key] = current[key] || [];
      }
      // parent = current;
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

// пошук елемента
export interface GetOptions {
  ids?: string[]; // шлях до конкретного елемента по id
  // Масив умов: будь-яка умова може збігтись (OR). Кожна умова — набір полів (AND всередині)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filter?: Array<Record<string, any>>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getCollection<T extends Record<string, any>>(
  collection: string,
  options: GetOptions = {}
): Promise<T[]> {
  const db = await readDB();
  const keys = collection.split('.');

  if (keys.length < 2) {
    throw new Error(`Формат колекції має бути мінімум з двох рівнів, напр. "users.profiles"`);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = db;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!current[key]) return [];
    current = current[key];
  }

  if (!Array.isArray(current)) {
    throw new Error(`"${keys.slice(0, -1).join('.')}" не є масивом`);
  }

  if (options.ids?.length) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    current = current.filter((user: any) => options.ids!.includes(user.id));
  }

  const lastKey = keys[keys.length - 1];
  let result: T[] = [];

  for (const parent of current) {
    if (Array.isArray(parent[lastKey])) {
      result.push(...parent[lastKey]);
    }
  }

  // 🔍 Логіка фільтрації: OR по умовах, AND всередині кожної умови
  if (Array.isArray(options.filter) && options.filter.length > 0) {
    result = result.filter((item) => {
      return options.filter!.some((condition) => {
        return Object.entries(condition).every(([key, value]) => {
          const fieldValue = item[key];
          if (typeof fieldValue === 'string' && typeof value === 'string') {
            return fieldValue.toLowerCase().includes(value.toLowerCase());
          }
          return fieldValue === value;
        });
      });
    });
  }

  return result;
}

// Оновлення колекції
export interface UpdateOptions {
  ids?: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filter?: Record<string, any>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updateCollection<T extends Record<string, any>>(
  collection: string,
  updates: Partial<T>,
  options: UpdateOptions = {}
): Promise<T | null> {
  const db = await readDB();
  const keys = collection.split('.');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = db;
  // let parent: any = null;
  // let keyForParent: string | null = null;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    if (!current[key]) {
      throw new Error(`"${keys.slice(0, i + 1).join('.')}" не знайдено`);
    }

    if (Array.isArray(current[key])) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let found: any = null;

      // шукаємо по id, якщо задано
      if (options.ids && options.ids[i]) {
        const id = options.ids[i];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        found = current[key].find((el: any) => el.id === id);
      }
      // або шукаємо по filter
      else if (options.filter) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        found = current[key].find((el: any) =>
          Object.entries(options.filter!).every(([fKey, fValue]) => el[fKey] === fValue)
        );
      }

      if (found) {
        // parent = current[key];
        // keyForParent = null; // ми працюємо з елементом масиву
        current = found;
      } else {
        throw new Error(`Елемент не знайдено у "${keys.slice(0, i + 1).join('.')}"`);
      }
    } else {
      // parent = current;
      // keyForParent = key;
      current = current[key];
    }
  }

  // оновлюємо знайдений об'єкт
  Object.assign(current, updates);

  await writeDB(db);
  return current as T;
}

/**
 * Видалити файл з папки uploads
 * @param filePath - шлях виду "/profiles/ava-1759333569240.png"
 */
export async function deletePublicFile(filePath: string) {
  if (!filePath) return;

  // прибираємо початковий слеш, якщо є
  const relativePath = filePath.startsWith('/') ? filePath.slice(1) : filePath;

  // будуємо абсолютний шлях до файлу
  const absolutePath = path.join(process.cwd(), 'uploads', relativePath);

  try {
    await fs.unlink(absolutePath);
    console.log(`Файл видалено: ${absolutePath}`);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err.code === 'ENOENT') {
      console.warn(`Файл не знайдено: ${absolutePath}`);
    } else {
      throw err;
    }
  }
}

// Видалення обʼєкту

export interface DeleteOptions {
  ids?: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filter?: Record<string, any>;
}

export async function deleteFromCollection(
  collection: string,
  options: DeleteOptions = {}
): Promise<boolean> {
  const db = await readDB();
  const keys = collection.split('.');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = db;
  // let parent: any = null;
  // let keyForParent: string | null = null;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    if (!current[key]) {
      return false;
    }

    if (Array.isArray(current[key])) {
      const id = options.ids?.[i];
      const filter = options.filter;

      let index = -1;

      if (id) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        index = current[key].findIndex((el: any) => el.id === id);
      } else if (filter) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        index = current[key].findIndex((el: any) =>
          Object.entries(filter).every(([fKey, fValue]) => el[fKey] === fValue)
        );
      }

      if (index === -1) return false;

      const isLastLevel = i === keys.length - 1;

      if (isLastLevel) {
        current[key].splice(index, 1);
        await writeDB(db);
        return true;
      } else {
        // parent = current[key];
        current = current[key][index];
        // keyForParent = null;
      }
    } else {
      // parent = current;
      // keyForParent = key;
      current = current[key];
    }
  }

  return false;
}
// Ініціалізація бази даних (створення файлу, якщо не існує)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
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
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const addIdToItem: any = (item: object) => {
  const uniqueId = uuidv4();
  const newItem = {
    id: uniqueId,
    ...item,
  };
  return newItem;
};
