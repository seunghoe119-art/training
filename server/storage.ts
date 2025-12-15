import { 
  type User, 
  type InsertUser,
  type TrainingCategory,
  type InsertTrainingCategory,
  type TrainingDrill,
  type InsertTrainingDrill
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllTrainingCategories(): Promise<TrainingCategory[]>;
  getTrainingCategory(id: string): Promise<TrainingCategory | undefined>;
  createTrainingCategory(category: InsertTrainingCategory & { id: string }): Promise<TrainingCategory>;
  
  getDrillsByCategory(categoryId: string): Promise<TrainingDrill[]>;
  getDrill(id: string): Promise<TrainingDrill | undefined>;
  createDrill(drill: InsertTrainingDrill): Promise<TrainingDrill>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private trainingCategories: Map<string, TrainingCategory>;
  private trainingDrills: Map<string, TrainingDrill>;

  constructor() {
    this.users = new Map();
    this.trainingCategories = new Map();
    this.trainingDrills = new Map();
    
    this.seedTrainingData();
  }

  private seedTrainingData() {
    const categories: (InsertTrainingCategory & { id: string })[] = [
      { id: "ball-handling", title: "볼 핸들링", subtitle: "파워 드리블 (한 손)", imageKey: "power_dribble", order: 1 },
      { id: "shooting", title: "슈팅", subtitle: "자유투", imageKey: "free_throw", order: 2 },
      { id: "dribble", title: "드리블", subtitle: "파워 드리블 크로스오버", imageKey: "crossover", order: 3 },
      { id: "pass", title: "패스", subtitle: "체스트 패스", imageKey: "chest_pass", order: 4 },
      { id: "defense", title: "수비", subtitle: "맨투맨 수비", imageKey: "defense", order: 5 },
    ];

    categories.forEach(cat => {
      this.trainingCategories.set(cat.id, cat);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllTrainingCategories(): Promise<TrainingCategory[]> {
    return Array.from(this.trainingCategories.values()).sort((a, b) => a.order - b.order);
  }

  async getTrainingCategory(id: string): Promise<TrainingCategory | undefined> {
    return this.trainingCategories.get(id);
  }

  async createTrainingCategory(category: InsertTrainingCategory & { id: string }): Promise<TrainingCategory> {
    this.trainingCategories.set(category.id, category);
    return category;
  }

  async getDrillsByCategory(categoryId: string): Promise<TrainingDrill[]> {
    return Array.from(this.trainingDrills.values()).filter(
      (drill) => drill.categoryId === categoryId
    );
  }

  async getDrill(id: string): Promise<TrainingDrill | undefined> {
    return this.trainingDrills.get(id);
  }

  async createDrill(insertDrill: InsertTrainingDrill): Promise<TrainingDrill> {
    const id = randomUUID();
    const drill: TrainingDrill = { ...insertDrill, id };
    this.trainingDrills.set(id, drill);
    return drill;
  }
}

export const storage = new MemStorage();
