import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/setup';
import { getAllMedia, getAllIcons, getAllPortfolio, getAllServices, getAllPackages } from '@/lib/db/queries';

export async function GET() {
  try {
    getDatabase();
    const media = getAllMedia();
    const icons = getAllIcons();
    const portfolio = getAllPortfolio();
    const services = getAllServices();
    const packages = getAllPackages();

    return NextResponse.json({
      success: true,
      message: 'Database initialized and synced successfully',
      counts: {
        media: media.length,
        videos: media.filter(m => m.type === 'video').length,
        sounds: media.filter(m => m.type === 'sound').length,
        wallpapers: media.filter(m => m.type === 'wallpaper').length,
        icons: icons.length,
        portfolio: portfolio.length,
        services: services.length,
        packages: packages.length,
      }
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST() {
  return GET();
}
