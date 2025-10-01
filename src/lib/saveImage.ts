import fs from 'fs';
import path from 'path';

interface SaveImageOptions {
  folder?: string;
  prefix?: string;
  extension?: string;
}

export function saveBase64Image(
  base64: string,
  options: SaveImageOptions = {}
): { fileName: string; filePath: string; publicPath: string } {
  if (!base64) throw new Error('No image provided');

  const match = base64.match(/^data:image\/(png|jpeg|jpg);base64,/);
  if (!match) throw new Error('Invalid base64 image format');

  const ext = options.extension || match[1] || 'png';
  const base64Data = base64.replace(/^data:image\/\w+;base64,/, '');

  const folder = options.folder || 'uploads';
  const folderPath = path.join(process.cwd(), folder);
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  const fileName = `${options.prefix || 'image'}-${Date.now()}.${ext}`;
  const filePath = path.join(folderPath, fileName);

  fs.writeFileSync(filePath, base64Data, 'base64');

  const isPublic = folder.startsWith('public/');
  const publicPath = isPublic ? `/${folder.replace('public/', '')}/${fileName}` : filePath;

  return { fileName, filePath, publicPath };
}
