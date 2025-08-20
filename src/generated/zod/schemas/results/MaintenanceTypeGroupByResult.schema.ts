import { z } from 'zod';
export const MaintenanceTypeGroupByResultSchema = z.array(z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  intervalValue: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
  equipmentId: z.string(),
  _count: z.object({
    id: z.number(),
    name: z.number(),
    description: z.number(),
    intervalType: z.number(),
    intervalValue: z.number(),
    createdAt: z.number(),
    updatedAt: z.number(),
    equipment: z.number(),
    equipmentId: z.number(),
    questions: z.number(),
    maintenances: z.number()
  }).optional(),
  _sum: z.object({
    intervalValue: z.number().nullable()
  }).nullable().optional(),
  _avg: z.object({
    intervalValue: z.number().nullable()
  }).nullable().optional(),
  _min: z.object({
    id: z.string().nullable(),
    name: z.string().nullable(),
    description: z.string().nullable(),
    intervalValue: z.number().int().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    equipmentId: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    name: z.string().nullable(),
    description: z.string().nullable(),
    intervalValue: z.number().int().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    equipmentId: z.string().nullable()
  }).nullable().optional()
}));