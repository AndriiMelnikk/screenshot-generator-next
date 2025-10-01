export const fileToBase64 = (file?: File | null): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file provided'));

    if (!file.type || !file.type.startsWith('image/')) {
      return reject(new Error('File is not an image'));
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) resolve(reader.result.toString());
      else reject(new Error('Failed to read file'));
    };
    reader.onerror = (error) => reject(new Error(`FileReader error: ${error}`));

    reader.readAsDataURL(file);
  });
};

export default fileToBase64;
