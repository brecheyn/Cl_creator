export async function parsePdfCv(buffer: Buffer): Promise<string> {
  try {
    const text = buffer.toString('utf-8', 0, Math.min(buffer.length, 50000));
    const cleanText = text
      .replace(/[\x00-\x1F\x7F-\x9F]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    
    if (cleanText.length < 50) {
      throw new Error('Le fichier semble vide');
    }
    
    return cleanText;
  } catch (error) {
    throw new Error("Pour de meilleurs résultats, utilisez le mode copier-coller");
  }
}
