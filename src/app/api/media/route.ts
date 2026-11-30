import { NextRequest, NextResponse } from 'next/server';
import { getAllMedia, createMedia } from '@/lib/db/queries';
import { MediaType } from '@/lib/db/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') as MediaType | null;
    const media = getAllMedia(type || undefined);
    return NextResponse.json({ success: true, data: media });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.title || !body.type || !body.url) {
      return NextResponse.json(
        { success: false, error: 'العنوان (title)، النوع (type)، والرابط (url) حقول مطلوبة.' },
        { status: 400 }
      );
    }

    const newItem = createMedia({
      type: body.type,
      title: body.title,
      url: body.url,
      embedUrl: body.embedUrl,
      description: body.description,
      duration: body.duration,
      category: body.category,
      isFeatured: Boolean(body.isFeatured),
      reciter: body.reciter,
      surah: body.surah,
      rawUrl: body.rawUrl,
      coverImage: body.coverImage,
      extraData: body.extraData,
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
