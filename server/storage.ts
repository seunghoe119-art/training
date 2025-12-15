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
      // 슈팅 - 골밑 & 레이업
      { id: "sh-f-1", categoryId: "shooting", name: "마이칸 드릴", description: "Mikan Drill - 양손 레이업 기초", duration: 300, difficulty: "beginner", subcategory: "골밑 & 레이업" },
      { id: "sh-f-2", categoryId: "shooting", name: "기본 45도 레이업", description: "Standard Layup", duration: 300, difficulty: "beginner", subcategory: "골밑 & 레이업" },
      { id: "sh-f-3", categoryId: "shooting", name: "리버스 레이업", description: "Reverse Layup", duration: 450, difficulty: "intermediate", subcategory: "골밑 & 레이업" },
      { id: "sh-f-4", categoryId: "shooting", name: "플로터", description: "Floater/Teardrop", duration: 450, difficulty: "intermediate", subcategory: "골밑 & 레이업" },
      { id: "sh-f-5", categoryId: "shooting", name: "유로스텝 레이업", description: "Euro Step", duration: 600, difficulty: "advanced", subcategory: "골밑 & 레이업" },
      
      // 슈팅 - 폼 슈팅
      { id: "sh-form-1", categoryId: "shooting", name: "원핸드 폼 슈팅", description: "One-hand Shooting", duration: 300, difficulty: "beginner", subcategory: "폼 슈팅" },
      { id: "sh-form-2", categoryId: "shooting", name: "라인 슈팅", description: "Line Shooting", duration: 300, difficulty: "beginner", subcategory: "폼 슈팅" },
      
      // 슈팅 - 스팟 슈팅 & 미드레인지
      { id: "sh-spot-1", categoryId: "shooting", name: "5스팟 슈팅", description: "Around the World", duration: 600, difficulty: "intermediate", subcategory: "스팟 슈팅 & 미드레인지" },
      { id: "sh-spot-2", categoryId: "shooting", name: "뱅크 슛", description: "Bank Shot", duration: 450, difficulty: "intermediate", subcategory: "스팟 슈팅 & 미드레인지" },
      { id: "sh-spot-3", categoryId: "shooting", name: "엘보우 점퍼", description: "Elbow Jumper", duration: 450, difficulty: "intermediate", subcategory: "스팟 슈팅 & 미드레인지" },
      
      // 슈팅 - 무빙 & 드리블 슈팅
      { id: "sh-dyn-1", categoryId: "shooting", name: "풀업 점퍼", description: "Pull-up Jumper", duration: 600, difficulty: "advanced", subcategory: "무빙 & 드리블 슈팅" },
      { id: "sh-dyn-2", categoryId: "shooting", name: "캐치 앤 슛", description: "Catch and Shoot", duration: 450, difficulty: "intermediate", subcategory: "무빙 & 드리블 슈팅" },
      { id: "sh-dyn-3", categoryId: "shooting", name: "스텝백", description: "Step-back", duration: 600, difficulty: "advanced", subcategory: "무빙 & 드리블 슈팅" },
      
      // 슈팅 - 자유투
      { id: "sh-ft-1", categoryId: "shooting", name: "자유투 루틴 연습", description: "Free Throw Routine", duration: 600, difficulty: "beginner", subcategory: "자유투" },
      
      // 볼 핸들링
      { id: "bh-1", categoryId: "ball-handling", name: "파워 드리블 기초", description: "한 손으로 강하게 드리블하는 기초 훈련", duration: 300, difficulty: "beginner", subcategory: "기초" },
      { id: "bh-2", categoryId: "ball-handling", name: "파워 드리블 응용", description: "다양한 방향으로 파워 드리블 연습", duration: 600, difficulty: "intermediate", subcategory: "응용" },
      
      // 드리블
      { id: "dr-1", categoryId: "dribble", name: "크로스오버 기초", description: "기본 크로스오버 동작 연습", duration: 300, difficulty: "beginner", subcategory: "기초" },
      { id: "dr-2", categoryId: "dribble", name: "스피드 크로스오버", description: "빠른 속도의 크로스오버 드리블", duration: 450, difficulty: "intermediate", subcategory: "응용" },
      
      // 패스
      { id: "pa-1", categoryId: "pass", name: "체스트 패스 기초", description: "정확한 체스트 패스 연습", duration: 300, difficulty: "beginner", subcategory: "기초" },
      { id: "pa-2", categoryId: "pass", name: "원핸드 패스", description: "한 손 패스 동작 연습", duration: 450, difficulty: "intermediate", subcategory: "응용" },
      
      // 수비
      { id: "de-1", categoryId: "defense", name: "수비 자세 유지", description: "낮은 자세로 수비 자세 유지하기", duration: 300, difficulty: "beginner", subcategory: "기초" },
      { id: "de-2", categoryId: "defense", name: "슬라이드 스텝", description: "좌우 슬라이드 스텝 훈련", duration: 600, difficulty: "intermediate", subcategory: "응용" },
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
    const drill: TrainingDrill = { 
      id,
      name: insertDrill.name,
      categoryId: insertDrill.categoryId,
      description: insertDrill.description ?? null,
      duration: insertDrill.duration ?? null,
      difficulty: insertDrill.difficulty ?? null,
      subcategory: insertDrill.subcategory ?? null,
    };
    this.trainingDrills.set(id, drill);
    return drill;
  }
}

export const storage = new MemStorage();
