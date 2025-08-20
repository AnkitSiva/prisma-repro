import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceWhereUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceWhereUniqueInput, Prisma.MaintenanceWhereUniqueInput> = z.object({
  id: z.string()
}).strict();
export const MaintenanceWhereUniqueInputObjectZodSchema = z.object({
  id: z.string()
}).strict();
