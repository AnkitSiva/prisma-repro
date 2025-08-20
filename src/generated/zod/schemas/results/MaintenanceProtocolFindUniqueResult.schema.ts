import { z } from 'zod';
export const MaintenanceProtocolFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  revision: z.number().int(),
  signatureUrl: z.string().optional(),
  signedAt: z.date().optional(),
  signedBy: z.string().optional(),
  completedAt: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  maintenance: z.unknown(),
  maintenanceId: z.string(),
  createdBy: z.unknown(),
  createdById: z.string(),
  booleanAnswers: z.array(z.unknown()),
  textAnswers: z.array(z.unknown()),
  dateAnswers: z.array(z.unknown())
}));