import { NextRequest, NextResponse } from 'next/server';
import { verifySessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';
import { findUserByEmail, getAdminUser } from '@/lib/db/queries';

export async function GET(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const { valid, username, role } = await verifySessionToken(sessionCookie);
    if (!valid || !username) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    // Lookup user in users table
    const user = findUserByEmail(username);
    if (user) {
      return NextResponse.json({
        authenticated: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          createdAt: user.createdAt,
        },
      });
    }

    // Fallback lookup in admin_users table
    const admin = getAdminUser(username);
    if (admin) {
      return NextResponse.json({
        authenticated: true,
        user: {
          id: 'usr-admin',
          name: 'خالد عطية (مدير الاستديو)',
          email: admin.username,
          role: 'admin',
          createdAt: admin.updatedAt,
        },
      });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: 'usr-session',
        name: username,
        email: username,
        role: role || 'user',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { authenticated: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
