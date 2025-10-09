import fs from 'fs';
import path from 'path';

type SaveFileOptions = {
  folder?: string;
  prefix?: string;
  extension?: string;
};

/**
 * Зберігає файл (Buffer або File) у папку uploads/...
 * Повертає { fileName, filePath, publicPath }
 */
export async function saveImg(file: File, options: SaveFileOptions = {}) {
  const { folder = 'photo', prefix = 'img' } = options;

  const ext = options.extension || file.name.split('.').pop() || 'png';
  const fileName = `${prefix}_${Date.now()}.${ext}`;

  const uploadDir = path.join(process.cwd(), 'uploads', folder);

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const filePath = path.join(uploadDir, fileName);
  fs.writeFileSync(filePath, buffer);

  const publicPath = `/${folder}/${fileName}`;

  return { fileName, filePath, publicPath: '/api/uploads' + publicPath };
}
