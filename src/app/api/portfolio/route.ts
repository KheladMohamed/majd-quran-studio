import { NextRequest, NextResponse } from 'next/server';
import { getAllPortfolio, createPortfolio } from '@/lib/db/queries';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const items = getAllPortfolio(category || undefined);
    return NextResponse.json({ success: true, data: items });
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
    if (!body.title || !body.category || !body.type || !body.desc) {
      return NextResponse.json(
        { success: false, error: 'العنوان والتصنيف والنوع والوصف حقول مطلوبة.' },
        { status: 400 }
      );
    }

    const newItem = createPortfolio({
      title: body.title,
      category: body.category,
      type: body.type,
      desc: body.desc,
      duration: body.duration || '',
      tags: Array.isArray(body.tags) ? body.tags : (body.tags ? body.tags.split(',') : []),
      mediaUrl: body.mediaUrl,
      coverImage: body.coverImage,
    });

    return NextResponse.json({ success: true, data: newItem }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
