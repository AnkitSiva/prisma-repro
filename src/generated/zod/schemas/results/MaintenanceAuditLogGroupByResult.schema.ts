import { z } from 'zod';
export const MaintenanceAuditLogGroupByResultSchema = z.array(z.object({
  id: z.string(),
  action: z.string(),
  oldValue: z.string(),
  newValue: z.string(),
  description: z.string(),
  createdAt: z.date(),
  maintenanceId: z.string(),
  userId: z.string(),
  _count: z.object({
    id: z.number(),
    action: z.number(),
    oldValue: z.number(),
    newValue: z.number(),
    description: z.number(),
    createdAt: z.number(),
    maintenance: z.number(),
    maintenanceId: z.number(),
    user: z.number(),
    userId: z.number()
  }).optional(),
  _min: z.object({
    id: z.string().nullable(),
    action: z.string().nullable(),
    oldValue: z.string().nullable(),
    newValue: z.string().nullable(),
    description: z.string().nullable(),
    createdAt: z.date().nullable(),
    maintenanceId: z.string().nullable(),
    userId: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    action: z.string().nullable(),
    oldValue: z.string().nullable(),
    newValue: z.string().nullable(),
    description: z.string().nullable(),
    createdAt: z.date().nullable(),
    maintenanceId: z.string().nullable(),
    userId: z.string().nullable()
  }).nullable().optional()
}));