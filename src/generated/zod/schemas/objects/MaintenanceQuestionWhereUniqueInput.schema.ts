import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceQuestionWhereUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionWhereUniqueInput, Prisma.MaintenanceQuestionWhereUniqueInput> = z.object({
  id: z.string()
}).strict();
export const MaintenanceQuestionWhereUniqueInputObjectZodSchema = z.object({
  id: z.string()
}).strict();
