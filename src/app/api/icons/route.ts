import { NextRequest, NextResponse } from 'next/server';
import { getAllIcons, createIcon } from '@/lib/db/queries';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const icons = getAllIcons(category || undefined);
    return NextResponse.json({ success: true, data: icons });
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
    if (!body.name || !body.label || !body.svgCode) {
      return NextResponse.json(
        { success: false, error: 'الاسم (name)، التسمية (label)، وكود SVG (svgCode) مطلوبة.' },
        { status: 400 }
      );
    }

    const newIcon = createIcon({
      name: body.name.trim(),
      label: body.label.trim(),
      svgCode: body.svgCode.trim(),
      category: body.category || 'general',
    });

    return NextResponse.json({ success: true, data: newIcon }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
