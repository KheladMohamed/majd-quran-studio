import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, createUser } from '@/lib/db/queries';
import { hashPassword, signSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, phone } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'الاسم، البريد الإلكتروني، وكلمة المرور حقول مطلوبة.' },
        { status: 400 }
      );
    }

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      return NextResponse.json(
        { success: false, error: 'يرجى كتابة الاسم بشكل صحيح (حرفين على الأقل).' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'كلمة المرور يجب أن لا تقل عن 6 أحرف أو أرقام.' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = findUserByEmail(trimmedEmail);
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'هذا البريد الإلكتروني مسجل بالفعل، يمكنك تسجيل الدخول.' },
        { status: 409 }
      );
    }

    // Hash password
    const { hash, salt } = hashPassword(password);

    // Create user with 'user' role
    const newUser = createUser({
      name: trimmedName,
      email: trimmedEmail,
      passwordHash: hash,
      salt,
      role: 'user',
      phone: phone ? phone.trim() : undefined,
    });

    // Create signed session token
    const token = await signSessionToken(newUser.email, 'user');

    const response = NextResponse.json(
      {
        success: true,
        message: 'تم إنشاء حسابك بنجاح! أهلاً بك في استديو مجد.',
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
      { status: 201 }
    );

    // Set HTTP-Only session cookie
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
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
