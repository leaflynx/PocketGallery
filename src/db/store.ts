import * as SQLite from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { eq } from 'drizzle-orm';
import { Directory, File, Paths } from 'expo-file-system';
import { Artwork } from '../api/museum';
import { preferences, savedWorks } from './schema';

const sqlite = SQLite.openDatabaseSync('pocket-gallery.db');
const db = drizzle(sqlite);
const images = new Directory(Paths.document, 'saved-art');

export async function initializeStore() {
  await sqlite.execAsync(`CREATE TABLE IF NOT EXISTS saved_works (
    id INTEGER PRIMARY KEY, title TEXT NOT NULL, creator TEXT, image_url TEXT,
    local_image TEXT, aspect_ratio REAL, date TEXT, location TEXT,
    tombstone TEXT, museum_url TEXT);
    CREATE TABLE IF NOT EXISTS preferences (key TEXT PRIMARY KEY, value TEXT NOT NULL);`);
  if (!images.exists) images.create();
}
export type SavedWork = typeof savedWorks.$inferSelect;
export async function listSaved() { return db.select().from(savedWorks).all(); }
export async function findSaved(id: number) {
  return (await db.select().from(savedWorks).where(eq(savedWorks.id, id)).limit(1))[0] || null;
}
export async function saveWork(art: Artwork) {
  // Use permanent documents storage: cache files can be removed by the OS.
  const file = new File(images, `${art.id}.jpg`);
  let localImage: string | null = null;
  if (art.imageUrl) {
    try {
      await File.downloadFileAsync(art.imageUrl, file);
      localImage = file.uri;
    } catch {
      if (file.exists) file.delete();
      throw new Error('Could not save the image. Please try again with a connection.');
    }
  }
  try {
    await db.insert(savedWorks).values({ id: art.id, title: art.title, creator: art.creator,
      imageUrl: art.imageUrl, localImage, aspectRatio: art.aspectRatio, date: art.date,
      location: art.location, tombstone: art.tombstone, museumUrl: art.museumUrl }).onConflictDoUpdate({
        target: savedWorks.id, set: { title: art.title, creator: art.creator, imageUrl: art.imageUrl,
          localImage, aspectRatio: art.aspectRatio, date: art.date, location: art.location,
          tombstone: art.tombstone, museumUrl: art.museumUrl },
      });
  } catch (error) {
    if (file.exists) file.delete();
    throw error;
  }
}
export async function removeWork(id: number) {
  await db.delete(savedWorks).where(eq(savedWorks.id, id));
  const file = new File(images, `${id}.jpg`);
  if (file.exists) file.delete();
}
export async function getPreference(key: string) {
  return (await db.select().from(preferences).where(eq(preferences.key, key)).limit(1))[0]?.value || null;
}
export async function setPreference(key: string, value: string) {
  await db.insert(preferences).values({ key, value }).onConflictDoUpdate({
    target: preferences.key, set: { value },
  });
}
