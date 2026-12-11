import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const savedWorks = sqliteTable('saved_works', {
  id: integer('id').primaryKey(),
  title: text('title').notNull(), creator: text('creator'),
  imageUrl: text('image_url'), localImage: text('local_image'),
  aspectRatio: real('aspect_ratio'), date: text('date'),
  location: text('location'), tombstone: text('tombstone'), museumUrl: text('museum_url'),
});
export const preferences = sqliteTable('preferences', {
  key: text('key').primaryKey(), value: text('value').notNull(),
});
