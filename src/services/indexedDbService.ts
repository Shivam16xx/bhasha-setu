import { CachedTranslation, LanguageCode } from "../types";

const DB_NAME = "BhashaSetuCacheDB";
const STORE_NAME = "translation_cache";
const DB_VERSION = 1;
const MAX_CACHE_SIZE = 50;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB is not supported in this browser"));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "key" });
        store.createIndex("timestamp", "timestamp", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function generateCacheKey(sourceLang: LanguageCode, targetLang: LanguageCode, text: string): string {
  const normalized = (text || "").toLowerCase().trim().replace(/[।!?.,;:"']/g, "");
  return `${sourceLang}__${targetLang}__${normalized}`;
}

export async function getCachedTranslation(
  sourceLang: LanguageCode,
  targetLang: LanguageCode,
  text: string
): Promise<CachedTranslation | null> {
  try {
    const db = await openDB();
    const key = generateCacheKey(sourceLang, targetLang, text);

    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);

      req.onsuccess = () => {
        const res = req.result as CachedTranslation | undefined;
        resolve(res || null);
      };
      req.onerror = () => resolve(null);
    });
  } catch (err) {
    console.warn("IndexedDB read error:", err);
    return null;
  }
}

export async function setCachedTranslation(
  sourceLang: LanguageCode,
  targetLang: LanguageCode,
  sourceText: string,
  translatedText: string,
  phonetic?: string
): Promise<void> {
  try {
    const db = await openDB();
    const key = generateCacheKey(sourceLang, targetLang, sourceText);
    const entry: CachedTranslation = {
      key,
      sourceLang,
      targetLang,
      sourceText,
      translatedText,
      phonetic,
      timestamp: Date.now()
    };

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(entry);

    // Evict oldest if beyond 50 entries
    const countReq = store.count();
    countReq.onsuccess = () => {
      if (countReq.result > MAX_CACHE_SIZE) {
        const index = store.index("timestamp");
        const cursorReq = index.openCursor();
        let itemsToDelete = countReq.result - MAX_CACHE_SIZE;

        cursorReq.onsuccess = (e) => {
          const cursor = (e.target as IDBRequest).result;
          if (cursor && itemsToDelete > 0) {
            cursor.delete();
            itemsToDelete--;
            cursor.continue();
          }
        };
      }
    };
  } catch (err) {
    console.warn("IndexedDB write error:", err);
  }
}

export async function getAllCachedTranslations(): Promise<CachedTranslation[]> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function getCachedCount(): Promise<number> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.count();
      req.onsuccess = () => resolve(req.result || 0);
      req.onerror = () => resolve(0);
    });
  } catch {
    return 0;
  }
}

export async function clearTranslationCache(): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.clear();
  } catch (err) {
    console.warn("Failed to clear translation cache:", err);
  }
}
