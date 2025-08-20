import { z } from 'zod';
export const MaintenanceProtocolGroupByResultSchema = z.array(z.object({
  id: z.string(),
  revision: z.number().int(),
  signatureUrl: z.string(),
  signedAt: z.date(),
  signedBy: z.string(),
  completedAt: z.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
  maintenanceId: z.string(),
  createdById: z.string(),
  _count: z.object({
    id: z.number(),
    revision: z.number(),
    signatureUrl: z.number(),
    signedAt: z.number(),
    signedBy: z.number(),
    completedAt: z.number(),
    createdAt: z.number(),
    updatedAt: z.number(),
    maintenance: z.number(),
    maintenanceId: z.number(),
    createdBy: z.number(),
    createdById: z.number(),
    booleanAnswers: z.number(),
    textAnswers: z.number(),
    dateAnswers: z.number()
  }).optional(),
  _sum: z.object({
    revision: z.number().nullable()
  }).nullable().optional(),
  _avg: z.object({
    revision: z.number().nullable()
  }).nullable().optional(),
  _min: z.object({
    id: z.string().nullable(),
    revision: z.number().int().nullable(),
    signatureUrl: z.string().nullable(),
    signedAt: z.date().nullable(),
    signedBy: z.string().nullable(),
    completedAt: z.date().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    maintenanceId: z.string().nullable(),
    createdById: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    revision: z.number().int().nullable(),
    signatureUrl: z.string().nullable(),
    signedAt: z.date().nullable(),
    signedBy: z.string().nullable(),
    completedAt: z.date().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    maintenanceId: z.string().nullable(),
    createdById: z.string().nullable()
  }).nullable().optional()
}));