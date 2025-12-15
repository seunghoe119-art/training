import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { supabase } from "./lib/supabase";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Get all drill counts for a specific date with drill info
  app.get("/api/drill-counts/by-date", async (req, res) => {
    try {
      const { date } = req.query;
      
      if (!date) {
        return res.status(400).json({ error: "Date is required" });
      }

      const { data, error } = await supabase
        .from('drill_counts')
        .select('*')
        .eq('date', date as string)
        .gt('count', 0);

      if (error && error.code !== 'PGRST116') {
        return res.status(500).json({ error: error.message });
      }

      if (!data || data.length === 0) {
        return res.json([]);
      }

      // Map drill IDs to drill info from storage
      const result = await Promise.all(
        data.map(async (record: any) => {
          const drill = await storage.getDrill(record.drill_id);
          const category = drill ? await storage.getTrainingCategory(drill.categoryId) : null;
          return {
            drillId: record.drill_id,
            drillName: drill?.name || record.drill_id,
            count: record.count,
            category: category?.title || "기타",
            categoryId: drill?.categoryId || "other",
          };
        })
      );

      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch drill counts by date" });
    }
  });

  // Drill count routes - Supabase 연동
  app.get("/api/drill-counts/:drillId", async (req, res) => {
    try {
      const { drillId } = req.params;
      const { date } = req.query;
      
      const { data, error } = await supabase
        .from('drill_counts')
        .select('*')
        .eq('drill_id', drillId)
        .eq('date', date as string)
        .single();

      if (error && error.code !== 'PGRST116') {
        return res.status(500).json({ error: error.message });
      }

      res.json({ count: data?.count || 0 });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch drill count" });
    }
  });

  app.post("/api/drill-counts", async (req, res) => {
    try {
      const { drillId, count, date } = req.body;

      // Check if record exists
      const { data: existing } = await supabase
        .from('drill_counts')
        .select('id')
        .eq('drill_id', drillId)
        .eq('date', date)
        .single();

      if (existing) {
        // Update existing record
        const { error } = await supabase
          .from('drill_counts')
          .update({ count })
          .eq('id', existing.id);

        if (error) {
          return res.status(500).json({ error: error.message });
        }
      } else {
        // Insert new record
        const { error } = await supabase
          .from('drill_counts')
          .insert({ drill_id: drillId, count, date });

        if (error) {
          return res.status(500).json({ error: error.message });
        }
      }

      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to save drill count" });
    }
  });

  app.get("/api/training-categories", async (req, res) => {
    try {
      const categories = await storage.getAllTrainingCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch training categories" });
    }
  });

  app.get("/api/training-categories/:id", async (req, res) => {
    try {
      const category = await storage.getTrainingCategory(req.params.id);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch training category" });
    }
  });

  app.get("/api/training-categories/:categoryId/drills", async (req, res) => {
    try {
      const drills = await storage.getDrillsByCategory(req.params.categoryId);
      res.json(drills);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch drills" });
    }
  });

  return httpServer;
}
