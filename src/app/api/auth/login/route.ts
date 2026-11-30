import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, getAdminUser } from '@/lib/db/queries';
import { verifyPassword, signSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const loginKey = (body.email || body.username || '').trim();
    const password = body.password || '';

    if (!loginKey || !password) {
      return NextResponse.json(
        { success: false, error: 'اسم المستخدم أو البريد الإلكتروني وكلمة المرور مطلوبة.' },
        { status: 400 }
      );
    }

    // 1. Check in users table (covers both customers and admin)
    const user = findUserByEmail(loginKey);
    if (user) {
      const isMatch = verifyPassword(password, user.passwordHash, user.salt);
      if (isMatch) {
        const token = await signSessionToken(user.email, user.role);

        const response = NextResponse.json({
          success: true,
          message: 'تم تسجيل الدخول بنجاح.',
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          redirectUrl: user.role === 'admin' ? '/admin' : '/my-account',
        });

        response.cookies.set({
          name: SESSION_COOKIE_NAME,
          value: token,
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 7 * 24 * 60 * 60, // 7 days
        });

        return response;
      }
    }

    // 2. Fallback check in admin_users table (for backward compatibility)
    const admin = getAdminUser(loginKey);
    if (admin) {
      const isMatch = verifyPassword(password, admin.passwordHash, admin.salt);
      if (isMatch) {
        const token = await signSessionToken(admin.username, 'admin');

        const response = NextResponse.json({
          success: true,
          message: 'تم تسجيل الدخول كمدير للاستديو.',
          user: {
            id: 'usr-admin',
            name: 'خالد عطية (مدير الاستديو)',
            email: admin.username,
            role: 'admin',
          },
          redirectUrl: '/admin',
        });

        response.cookies.set({
          name: SESSION_COOKIE_NAME,
          value: token,
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 7 * 24 * 60 * 60,
        });

        return response;
      }
    }

    return NextResponse.json(
      { success: false, error: 'بيانات الدخول غير صحيحة. يرجى التأكد من البريد أو اسم المستخدم وكلمة المرور.' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
