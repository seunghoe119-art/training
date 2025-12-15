import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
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
