import { z } from "zod";

export const cropSchema = z.object({
  id: z.string(),
  name: z.object({
    en: z.string(),
    ar: z.string(),
  }),
  description: z.object({
    en: z.string(),
    ar: z.string(),
  }),
  category: z.enum(["cereals", "vegetables", "fruits"]),
  season: z.object({
    en: z.string(),
    ar: z.string(),
  }),
  area: z.string(),
  status: z.object({
    en: z.string(),
    ar: z.string(),
  }),
  image: z.string(),
});

export const plantSchema = z.object({
  id: z.string(),
  name: z.object({
    en: z.string(),
    ar: z.string(),
  }),
  description: z.object({
    en: z.string(),
    ar: z.string(),
  }),
  category: z.enum(["native", "rare", "endangered"]),
  habitat: z.object({
    en: z.string(),
    ar: z.string(),
  }),
  status: z.object({
    en: z.string(),
    ar: z.string(),
  }),
  bloom: z.object({
    en: z.string(),
    ar: z.string(),
  }).optional(),
  importance: z.object({
    en: z.string(),
    ar: z.string(),
  }).optional(),
  image: z.string(),
});

export const feedbackSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  category: z.enum(["irrigation", "crops", "technology", "policy", "other"]),
  subject: z.string(),
  message: z.string().min(10),
  createdAt: z.date(),
});

export type Crop = z.infer<typeof cropSchema>;
export type Plant = z.infer<typeof plantSchema>;
export type Feedback = z.infer<typeof feedbackSchema>;

export const insertFeedbackSchema = feedbackSchema.omit({ id: true, createdAt: true });
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
