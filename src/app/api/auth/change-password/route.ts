import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser, updateAdminPassword } from '@/lib/db/queries';
import { verifyPassword, hashPassword, verifySessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) {
      return NextResponse.json({ success: false, error: 'غير مصرح لك بالوصول.' }, { status: 401 });
    }

    const { valid, username } = await verifySessionToken(sessionCookie);
    if (!valid || !username) {
      return NextResponse.json({ success: false, error: 'انتهت صلاحية الجلسة، يرجى تسجيل الدخول مجدداً.' }, { status: 401 });
    }

    const body = await request.json();
    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { success: false, error: 'يرجى إدخال كلمة المرور الحالية وكلمة المرور الجديدة.' },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, error: 'كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل.' },
        { status: 400 }
      );
    }

    const admin = getAdminUser(username);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'المستخدم غير موجود.' }, { status: 404 });
    }

    const isMatch = verifyPassword(currentPassword, admin.passwordHash, admin.salt);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, error: 'كلمة المرور الحالية غير صحيحة.' },
        { status: 400 }
      );
    }

    const { hash, salt } = hashPassword(newPassword);
    updateAdminPassword(username, hash, salt);

    return NextResponse.json({
      success: true,
      message: 'تم تحديث كلمة المرور بنجاح!',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
