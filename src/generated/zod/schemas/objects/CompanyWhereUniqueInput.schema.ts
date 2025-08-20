import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const CompanyWhereUniqueInputObjectSchema: z.ZodType<Prisma.CompanyWhereUniqueInput, Prisma.CompanyWhereUniqueInput> = z.object({
  id: z.string()
}).strict();
export const CompanyWhereUniqueInputObjectZodSchema = z.object({
  id: z.string()
}).strict();
