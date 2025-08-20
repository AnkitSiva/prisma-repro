import { z } from 'zod';
export const MaintenanceGroupByResultSchema = z.array(z.object({
  id: z.string(),
  scheduledAt: z.date(),
  completedAt: z.date(),
  notes: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  equipmentId: z.string(),
  maintenanceTypeId: z.string(),
  assignedToId: z.string(),
  _count: z.object({
    id: z.number(),
    scheduledAt: z.number(),
    completedAt: z.number(),
    status: z.number(),
    notes: z.number(),
    createdAt: z.number(),
    updatedAt: z.number(),
    equipment: z.number(),
    equipmentId: z.number(),
    maintenanceType: z.number(),
    maintenanceTypeId: z.number(),
    assignedTo: z.number(),
    assignedToId: z.number(),
    files: z.number(),
    protocols: z.number(),
    auditLogs: z.number()
  }).optional(),
  _min: z.object({
    id: z.string().nullable(),
    scheduledAt: z.date().nullable(),
    completedAt: z.date().nullable(),
    notes: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    equipmentId: z.string().nullable(),
    maintenanceTypeId: z.string().nullable(),
    assignedToId: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    scheduledAt: z.date().nullable(),
    completedAt: z.date().nullable(),
    notes: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    equipmentId: z.string().nullable(),
    maintenanceTypeId: z.string().nullable(),
    assignedToId: z.string().nullable()
  }).nullable().optional()
}));