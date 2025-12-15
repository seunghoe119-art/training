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

    const drills: TrainingDrill[] = [
      { id: "bh-1", categoryId: "ball-handling", name: "파워 드리블 기초", description: "한 손으로 강하게 드리블하는 기초 훈련", duration: 300, difficulty: "beginner" },
      { id: "bh-2", categoryId: "ball-handling", name: "파워 드리블 응용", description: "다양한 방향으로 파워 드리블 연습", duration: 600, difficulty: "intermediate" },
      { id: "sh-1", categoryId: "shooting", name: "자유투 폼 연습", description: "정확한 자유투 폼 만들기", duration: 300, difficulty: "beginner" },
      { id: "sh-2", categoryId: "shooting", name: "자유투 10연속", description: "연속으로 10개 성공하기", duration: 900, difficulty: "advanced" },
      { id: "dr-1", categoryId: "dribble", name: "크로스오버 기초", description: "기본 크로스오버 동작 연습", duration: 300, difficulty: "beginner" },
      { id: "dr-2", categoryId: "dribble", name: "스피드 크로스오버", description: "빠른 속도의 크로스오버 드리블", duration: 450, difficulty: "intermediate" },
      { id: "pa-1", categoryId: "pass", name: "체스트 패스 기초", description: "정확한 체스트 패스 연습", duration: 300, difficulty: "beginner" },
      { id: "pa-2", categoryId: "pass", name: "원핸드 패스", description: "한 손 패스 동작 연습", duration: 450, difficulty: "intermediate" },
      { id: "de-1", categoryId: "defense", name: "수비 자세 유지", description: "낮은 자세로 수비 자세 유지하기", duration: 300, difficulty: "beginner" },
      { id: "de-2", categoryId: "defense", name: "슬라이드 스텝", description: "좌우 슬라이드 스텝 훈련", duration: 600, difficulty: "intermediate" },
    ];

    drills.forEach(drill => {
      this.trainingDrills.set(drill.id, drill);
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
