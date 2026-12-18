import type { ProfileImageReference, ResumeDocument } from '../../types/resume';
import { createId, normalizeResume } from '../utils/resumeHelpers';

const DB_NAME = 'vidya_resume_studio_v1';
const DB_VERSION = 1;
const STORE_RESUMES = 'resumes';
const STORE_SOURCE_FILES = 'sourceFiles';
const STORE_PROFILE_IMAGES = 'profileImages';
const FALLBACK_LS_KEY = 'vidya_resume_studio_fallback_v1';

interface StoredBlobRecord {
  key: string;
  blob: Blob;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  updatedAt: string;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function isIndexedDbAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openResumeDb(): Promise<IDBDatabase> {
  if (!isIndexedDbAvailable()) {
    return Promise.reject(new Error('IndexedDB is unavailable in this browser context.'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_RESUMES)) {
        const store = db.createObjectStore(STORE_RESUMES, { keyPath: 'id' });
        store.createIndex('updatedAt', 'updatedAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_SOURCE_FILES)) {
        db.createObjectStore(STORE_SOURCE_FILES, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_PROFILE_IMAGES)) {
        db.createObjectStore(STORE_PROFILE_IMAGES, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      dbPromise = null;
      reject(request.error ?? new Error('Failed to open IndexedDB database.'));
    };
  });

  return dbPromise;
}

function readFallbackResumes(): ResumeDocument[] {
  try {
    const raw = window.localStorage.getItem(FALLBACK_LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => normalizeResume(item as Partial<ResumeDocument>));
  } catch {
    return [];
  }
}

function writeFallbackResumes(items: ResumeDocument[]): void {
  try {
    window.localStorage.setItem(FALLBACK_LS_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota errors gracefully
  }
}

/**
 * Current repository has no persistent backend API (backend/ only holds .gitkeep).
 * Server-side sharing & cross-device sync require a backend persistence layer.
 */
export function isBackendPersistenceConfigured(): boolean {
  return false;
}

export function getStorageModeLabel(): string {
  return isIndexedDbAvailable()
    ? 'Saved locally in this browser (IndexedDB)'
    : 'Saved locally in this browser (localStorage fallback)';
}

export async function listResumes(): Promise<ResumeDocument[]> {
  try {
    const db = await openResumeDb();
    return await new Promise<ResumeDocument[]>((resolve, reject) => {
      const tx = db.transaction(STORE_RESUMES, 'readonly');
      const store = tx.objectStore(STORE_RESUMES);
      const req = store.getAll();
      req.onsuccess = () => {
        const docs = (req.result as Partial<ResumeDocument>[])
          .map((d) => normalizeResume(d))
          .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        resolve(docs);
      };
      req.onerror = () => reject(req.error ?? new Error('Failed to read resumes.'));
    });
  } catch {
    return readFallbackResumes().sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }
}

export async function getResumeById(id: string): Promise<ResumeDocument | null> {
  if (!id) return null;
  try {
    const db = await openResumeDb();
    return await new Promise<ResumeDocument | null>((resolve, reject) => {
      const tx = db.transaction(STORE_RESUMES, 'readonly');
      const req = tx.objectStore(STORE_RESUMES).get(id);
      req.onsuccess = () => {
        resolve(req.result ? normalizeResume(req.result as Partial<ResumeDocument>) : null);
      };
      req.onerror = () => reject(req.error ?? new Error('Failed to load resume.'));
    });
  } catch {
    const found = readFallbackResumes().find((r) => r.id === id);
    return found ?? null;
  }
}

export async function saveResume(doc: ResumeDocument): Promise<ResumeDocument> {
  const normalized: ResumeDocument = {
    ...normalizeResume(doc),
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openResumeDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_RESUMES, 'readwrite');
      tx.objectStore(STORE_RESUMES).put(normalized);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to save resume.'));
    });
    return normalized;
  } catch {
    const all = readFallbackResumes().filter((r) => r.id !== normalized.id);
    writeFallbackResumes([normalized, ...all]);
    return normalized;
  }
}

export async function renameResume(id: string, nextName: string): Promise<ResumeDocument | null> {
  const existing = await getResumeById(id);
  if (!existing) return null;
  const trimmed = nextName.trim();
  if (!trimmed) return existing;
  return saveResume({ ...existing, name: trimmed });
}

export async function duplicateResume(id: string): Promise<ResumeDocument | null> {
  const existing = await getResumeById(id);
  if (!existing) return null;
  const now = new Date().toISOString();
  const nextId = createId('resume');

  let clonedImageRef: ProfileImageReference | undefined;
  if (existing.profileImage?.blobKey) {
    const blob = await getProfileImageBlob(existing.profileImage.blobKey);
    if (blob) {
      const file = new File([blob], existing.profileImage.fileName, {
        type: existing.profileImage.mimeType,
      });
      clonedImageRef = await saveProfileImageBlob(nextId, file);
    }
  }

  let clonedSource = existing.sourceDocument;
  if (existing.sourceDocument?.blobKey) {
    const srcBlob = await getSourceFileBlob(existing.sourceDocument.blobKey);
    if (srcBlob) {
      const newKey = await saveSourceFileBlob(
        nextId,
        srcBlob,
        existing.sourceDocument.fileName,
        existing.sourceDocument.mimeType
      );
      clonedSource = {
        ...existing.sourceDocument,
        blobKey: newKey,
      };
    } else {
      clonedSource = undefined;
    }
  }

  const duplicated: ResumeDocument = {
    ...normalizeResume(existing),
    id: nextId,
    name: `${existing.name} (Copy)`,
    visibility: 'private',
    profileImage: clonedImageRef,
    sourceDocument: clonedSource,
    createdAt: now,
    updatedAt: now,
  };

  return saveResume(duplicated);
}

export async function deleteResume(id: string): Promise<void> {
  const existing = await getResumeById(id);

  if (existing?.profileImage?.blobKey) {
    await deleteBlobRecord(STORE_PROFILE_IMAGES, existing.profileImage.blobKey);
  }
  if (existing?.sourceDocument?.blobKey) {
    await deleteBlobRecord(STORE_SOURCE_FILES, existing.sourceDocument.blobKey);
  }

  try {
    const db = await openResumeDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_RESUMES, 'readwrite');
      tx.objectStore(STORE_RESUMES).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to delete resume.'));
    });
  } catch {
    writeFallbackResumes(readFallbackResumes().filter((r) => r.id !== id));
  }
}

async function putBlobRecord(storeName: string, record: StoredBlobRecord): Promise<void> {
  const db = await openResumeDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error(`Failed to store binary in ${storeName}.`));
  });
}

async function getBlobRecord(storeName: string, key: string): Promise<Blob | null> {
  try {
    const db = await openResumeDb();
    return await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => {
        const rec = req.result as StoredBlobRecord | undefined;
        resolve(rec?.blob ?? null);
      };
      req.onerror = () => reject(req.error ?? new Error(`Failed to read binary from ${storeName}.`));
    });
  } catch {
    return null;
  }
}

async function deleteBlobRecord(storeName: string, key: string): Promise<void> {
  try {
    const db = await openResumeDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error(`Failed to delete binary from ${storeName}.`));
    });
  } catch {
    // Ignore cleanup errors
  }
}

export async function saveProfileImageBlob(
  resumeId: string,
  file: File
): Promise<ProfileImageReference> {
  const key = `img_${resumeId}_${Date.now()}`;
  const updatedAt = new Date().toISOString();
  await putBlobRecord(STORE_PROFILE_IMAGES, {
    key,
    blob: file,
    fileName: file.name,
    mimeType: file.type || 'image/png',
    sizeBytes: file.size,
    updatedAt,
  });

  return {
    blobKey: key,
    fileName: file.name,
    mimeType: file.type || 'image/png',
    sizeBytes: file.size,
    updatedAt,
  };
}

export async function getProfileImageBlob(blobKey: string): Promise<Blob | null> {
  return getBlobRecord(STORE_PROFILE_IMAGES, blobKey);
}

export async function deleteProfileImageBlob(blobKey: string): Promise<void> {
  return deleteBlobRecord(STORE_PROFILE_IMAGES, blobKey);
}

export async function saveSourceFileBlob(
  resumeId: string,
  blob: Blob,
  fileName: string,
  mimeType: string
): Promise<string> {
  const key = `src_${resumeId}_${Date.now()}`;
  await putBlobRecord(STORE_SOURCE_FILES, {
    key,
    blob,
    fileName,
    mimeType: mimeType || 'application/octet-stream',
    sizeBytes: blob.size,
    updatedAt: new Date().toISOString(),
  });
  return key;
}

export async function getSourceFileBlob(blobKey: string): Promise<Blob | null> {
  return getBlobRecord(STORE_SOURCE_FILES, blobKey);
}
