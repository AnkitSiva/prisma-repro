import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceTypeWhereUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeWhereUniqueInput, Prisma.MaintenanceTypeWhereUniqueInput> = z.object({
  id: z.string()
}).strict();
export const MaintenanceTypeWhereUniqueInputObjectZodSchema = z.object({
  id: z.string()
}).strict();
