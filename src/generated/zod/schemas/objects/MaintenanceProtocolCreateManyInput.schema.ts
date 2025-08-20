import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceProtocolCreateManyInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateManyInput, Prisma.MaintenanceProtocolCreateManyInput> = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceId: z.string(),
  createdById: z.string()
}).strict();
export const MaintenanceProtocolCreateManyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceId: z.string(),
  createdById: z.string()
}).strict();
