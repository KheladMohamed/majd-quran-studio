import { NextRequest, NextResponse } from 'next/server';
import { verifySessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';
import { findUserByEmail, getAdminUser, updateUserProfile } from '@/lib/db/queries';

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

export async function PATCH(request: NextRequest) {
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) {
    return NextResponse.json({ success: false, error: 'Please sign in to update your profile.' }, { status: 401 });
  }

  const { valid, username, role } = await verifySessionToken(sessionCookie);
  if (!valid || !username) {
    return NextResponse.json({ success: false, error: 'Your session has expired. Please sign in again.' }, { status: 401 });
  }
  if (role !== 'user') {
    return NextResponse.json({ success: false, error: 'Only customer accounts can update a profile here.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'The profile details could not be read.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ success: false, error: 'Please provide valid profile details.' }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  if (typeof fields.name !== 'string') {
    return NextResponse.json({ success: false, error: 'Please enter your name.' }, { status: 400 });
  }
  if (fields.phone !== undefined && fields.phone !== null && typeof fields.phone !== 'string') {
    return NextResponse.json({ success: false, error: 'Please enter a valid phone number.' }, { status: 400 });
  }

  const name = fields.name.trim();
  const phone = typeof fields.phone === 'string' ? fields.phone.trim() : '';
  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ success: false, error: 'Your name must be between 2 and 100 characters.' }, { status: 400 });
  }
  if (phone.length > 40) {
    return NextResponse.json({ success: false, error: 'Your phone number must be 40 characters or fewer.' }, { status: 400 });
  }

  try {
    const user = findUserByEmail(username);
    if (!user || user.role !== 'user') {
      return NextResponse.json({ success: false, error: 'Customer profile not found.' }, { status: 404 });
    }

    const updatedUser = updateUserProfile(user.id, name, phone || undefined);
    if (!updatedUser) {
      return NextResponse.json({ success: false, error: 'Customer profile not found.' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        phone: updatedUser.phone,
        createdAt: updatedUser.createdAt,
      },
    });
  } catch (error) {
    console.error('Profile update failed:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to update your profile right now.' },
      { status: 500 }
    );
  }
}
