import { z } from 'zod';
export const EquipmentAggregateResultSchema = z.object({  _count: z.object({
    id: z.number(),
    name: z.number(),
    description: z.number(),
    mainPhotoUrl: z.number(),
    createdAt: z.number(),
    updatedAt: z.number(),
    customer: z.number(),
    customerId: z.number(),
    files: z.number(),
    maintenances: z.number(),
    maintenanceTypes: z.number()
  }).optional(),
  _min: z.object({
    id: z.string().nullable(),
    name: z.string().nullable(),
    description: z.string().nullable(),
    mainPhotoUrl: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    customerId: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    name: z.string().nullable(),
    description: z.string().nullable(),
    mainPhotoUrl: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    customerId: z.string().nullable()
  }).nullable().optional()});