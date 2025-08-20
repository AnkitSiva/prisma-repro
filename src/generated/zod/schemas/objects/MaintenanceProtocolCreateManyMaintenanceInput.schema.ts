import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceProtocolCreateManyMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateManyMaintenanceInput, Prisma.MaintenanceProtocolCreateManyMaintenanceInput> = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  createdById: z.string()
}).strict();
export const MaintenanceProtocolCreateManyMaintenanceInputObjectZodSchema = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  createdById: z.string()
}).strict();
