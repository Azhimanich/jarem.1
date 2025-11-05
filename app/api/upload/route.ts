import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export const runtime = 'nodejs';

async function ensureDirectory(directoryPath: string): Promise<void> {
  try {
    await fs.mkdir(directoryPath, { recursive: true });
  } catch {
    // ignore if exists or cannot create
  }
}

function getSafeFileName(originalName: string): string {
  const timePart = Date.now();
  const randomPart = Math.random().toString(36).slice(2, 10);
  const ext = path.extname(originalName || '').toLowerCase() || '.png';
  return `${timePart}-${randomPart}${ext}`;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const folder = (formData.get('folder') as string) || 'products';

    if (!file || typeof file === 'string') {
      return NextResponse.json({ message: 'No file uploaded' }, { status: 400 });
    }

    // Validate mime type (basic)
    const acceptable = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (file.type && !acceptable.includes(file.type)) {
      return NextResponse.json({ message: 'Tipe file tidak didukung' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadBase = path.join(process.cwd(), 'public', 'uploads', folder);
    await ensureDirectory(uploadBase);

    const filename = getSafeFileName((file as any).name || 'image');
    const filePath = path.join(uploadBase, filename);
    await fs.writeFile(filePath, buffer);

    const publicPath = `/uploads/${folder}/${filename}`;
    return NextResponse.json({ path: publicPath }, { status: 201 });
  } catch (err) {
    console.error('Upload failed:', err);
    return NextResponse.json({ message: 'Gagal mengunggah gambar' }, { status: 500 });
  }
}


