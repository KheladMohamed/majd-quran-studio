import { NextRequest, NextResponse } from 'next/server';
import { updateIcon, deleteIcon } from '@/lib/db/queries';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updated = updateIcon(id, body);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'الأيقونة غير موجودة' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    deleteIcon(id);
    return NextResponse.json({ success: true, message: 'تم حذف الأيقونة بنجاح' });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
