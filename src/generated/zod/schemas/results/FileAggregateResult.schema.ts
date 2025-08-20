import { z } from 'zod';
export const FileAggregateResultSchema = z.object({  _count: z.object({
    id: z.number(),
    filename: z.number(),
    originalName: z.number(),
    url: z.number(),
    type: z.number(),
    size: z.number(),
    createdAt: z.number(),
    equipment: z.number(),
    equipmentId: z.number(),
    maintenance: z.number(),
    maintenanceId: z.number()
  }).optional(),
  _sum: z.object({
    size: z.number().nullable()
  }).nullable().optional(),
  _avg: z.object({
    size: z.number().nullable()
  }).nullable().optional(),
  _min: z.object({
    id: z.string().nullable(),
    filename: z.string().nullable(),
    originalName: z.string().nullable(),
    url: z.string().nullable(),
    size: z.number().int().nullable(),
    createdAt: z.date().nullable(),
    equipmentId: z.string().nullable(),
    maintenanceId: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    filename: z.string().nullable(),
    originalName: z.string().nullable(),
    url: z.string().nullable(),
    size: z.number().int().nullable(),
    createdAt: z.date().nullable(),
    equipmentId: z.string().nullable(),
    maintenanceId: z.string().nullable()
  }).nullable().optional()});