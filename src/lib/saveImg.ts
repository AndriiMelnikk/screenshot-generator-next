import fs from 'fs';
import path from 'path';

type SaveFileOptions = {
  folder?: string;
  prefix?: string;
  extension?: string;
};

/**
 * Зберігає файл (Buffer або File) у папку public/...
 * Повертає { fileName, filePath, publicPath }
 */
export async function saveImg(file: File, options: SaveFileOptions = {}) {
  const { folder = 'photo', prefix = 'img' } = options;

  // створюємо унікальне ім'я файлу
  const ext = options.extension || file.name.split('.').pop() || 'png';
  const fileName = `${prefix}_${Date.now()}.${ext}`;

  // абсолютний шлях до папки public/<folder>
  const uploadDir = path.join(process.cwd(), 'public', folder);

  // створюємо директорію, якщо її нема
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // читаємо файл у буфер
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // зберігаємо файл
  const filePath = path.join(uploadDir, fileName);
  fs.writeFileSync(filePath, buffer);

  // публічний шлях (щоб потім підставити у <img src=...>)
  const publicPath = `/${folder}/${fileName}`;

  return { fileName, filePath, publicPath };
}
