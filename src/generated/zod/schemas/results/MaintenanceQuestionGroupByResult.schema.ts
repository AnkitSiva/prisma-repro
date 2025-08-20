import { z } from 'zod';
export const MaintenanceQuestionGroupByResultSchema = z.array(z.object({
  id: z.string(),
  text: z.string(),
  required: z.boolean(),
  order: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
  maintenanceTypeId: z.string(),
  _count: z.object({
    id: z.number(),
    text: z.number(),
    type: z.number(),
    required: z.number(),
    order: z.number(),
    createdAt: z.number(),
    updatedAt: z.number(),
    maintenanceType: z.number(),
    maintenanceTypeId: z.number(),
    booleanAnswers: z.number(),
    textAnswers: z.number(),
    dateAnswers: z.number()
  }).optional(),
  _sum: z.object({
    order: z.number().nullable()
  }).nullable().optional(),
  _avg: z.object({
    order: z.number().nullable()
  }).nullable().optional(),
  _min: z.object({
    id: z.string().nullable(),
    text: z.string().nullable(),
    order: z.number().int().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    maintenanceTypeId: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    text: z.string().nullable(),
    order: z.number().int().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    maintenanceTypeId: z.string().nullable()
  }).nullable().optional()
}));