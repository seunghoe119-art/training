import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const trainingCategories = pgTable("training_categories", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  imageKey: text("image_key").notNull(),
  order: integer("order").notNull(),
});

export const insertTrainingCategorySchema = createInsertSchema(trainingCategories).omit({
  id: true,
});

export type InsertTrainingCategory = z.infer<typeof insertTrainingCategorySchema>;
export type TrainingCategory = typeof trainingCategories.$inferSelect;

export const trainingDrills = pgTable("training_drills", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  categoryId: varchar("category_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  duration: integer("duration"),
  difficulty: text("difficulty"),
  subcategory: text("subcategory"),
});

export const insertTrainingDrillSchema = createInsertSchema(trainingDrills).omit({
  id: true,
});

export type InsertTrainingDrill = z.infer<typeof insertTrainingDrillSchema>;
export type TrainingDrill = typeof trainingDrills.$inferSelect;

// Drill count type for Supabase (not using Drizzle since Supabase is separate)
export interface DrillCount {
  id: string;
  drill_id: string;
  count: number;
  date: string; // YYYY-MM-DD format
  created_at?: string;
  updated_at?: string;
}
