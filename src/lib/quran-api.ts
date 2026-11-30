export interface SurahMeta {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: "Meccan" | "Medinan";
}

export interface AyahEdition {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | object;
  audio?: string;
  audioSecondary?: string[];
  surah?: SurahMeta;
}

export interface SurahDetail {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: AyahEdition[];
}

export interface SearchResult {
  count: number;
  matches: AyahEdition[];
}

// Fetch list of all 114 Surahs
export async function fetchAllSurahs(): Promise<SurahMeta[]> {
  try {
    const res = await fetch("https://api.alquran.cloud/v1/surah", {
      next: { revalidate: 604800 } // Cache for 1 week
    });
    const data = await res.json();
    if (data.code === 200) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching surahs:", error);
    return [];
  }
}

// Fetch a single Surah with Uthmani text, English translation, and Audio
export async function fetchSurahWithEditions(surahId: number): Promise<{
  uthmani: SurahDetail | null;
  translation: SurahDetail | null;
  audio: SurahDetail | null;
}> {
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahId}/editions/quran-uthmani,en.asad,ar.alafasy`, {
      next: { revalidate: 604800 }
    });
    const data = await res.json();
    if (data.code === 200 && Array.isArray(data.data)) {
      return {
        uthmani: data.data[0],
        translation: data.data[1],
        audio: data.data[2],
      };
    }
    return { uthmani: null, translation: null, audio: null };
  } catch (error) {
    console.error("Error fetching surah editions:", error);
    return { uthmani: null, translation: null, audio: null };
  }
}

// Search across the Quran
export async function searchQuran(keyword: string): Promise<SearchResult> {
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(keyword)}/all/quran-uthmani`);
    const data = await res.json();
    if (data.code === 200) {
      return {
        count: data.data.count,
        matches: data.data.matches,
      };
    }
    return { count: 0, matches: [] };
  } catch (error) {
    console.error("Error searching quran:", error);
    return { count: 0, matches: [] };
  }
}
