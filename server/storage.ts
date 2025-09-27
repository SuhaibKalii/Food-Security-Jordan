import { type Feedback, type InsertFeedback } from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface for the Food Security Jordan website
export interface IStorage {
  // Feedback methods
  createFeedback(feedback: InsertFeedback): Promise<Feedback>;
  getAllFeedback(): Promise<Feedback[]>;
  getFeedbackById(id: string): Promise<Feedback | undefined>;
}

export class MemStorage implements IStorage {
  private feedback: Map<string, Feedback>;

  constructor() {
    this.feedback = new Map();
  }

  async createFeedback(insertFeedback: InsertFeedback): Promise<Feedback> {
    const id = randomUUID();
    const feedback: Feedback = { 
      ...insertFeedback, 
      id, 
      createdAt: new Date() 
    };
    this.feedback.set(id, feedback);
    return feedback;
  }

  async getAllFeedback(): Promise<Feedback[]> {
    return Array.from(this.feedback.values());
  }

  async getFeedbackById(id: string): Promise<Feedback | undefined> {
    return this.feedback.get(id);
  }
}

export const storage = new MemStorage();