import { z } from 'zod';
export const MaintenanceAnswerTextGroupByResultSchema = z.array(z.object({
  id: z.string(),
  value: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  protocolId: z.string(),
  questionId: z.string(),
  _count: z.object({
    id: z.number(),
    value: z.number(),
    createdAt: z.number(),
    updatedAt: z.number(),
    protocol: z.number(),
    protocolId: z.number(),
    question: z.number(),
    questionId: z.number()
  }).optional(),
  _min: z.object({
    id: z.string().nullable(),
    value: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    protocolId: z.string().nullable(),
    questionId: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    value: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    protocolId: z.string().nullable(),
    questionId: z.string().nullable()
  }).nullable().optional()
}));