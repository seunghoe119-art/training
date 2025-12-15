import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { supabase } from "./lib/supabase";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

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
          .update({ count, updated_at: new Date().toISOString() })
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
