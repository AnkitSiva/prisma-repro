import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceProtocolCreateManyCreatedByInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateManyCreatedByInput, Prisma.MaintenanceProtocolCreateManyCreatedByInput> = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceId: z.string()
}).strict();
export const MaintenanceProtocolCreateManyCreatedByInputObjectZodSchema = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceId: z.string()
}).strict();
