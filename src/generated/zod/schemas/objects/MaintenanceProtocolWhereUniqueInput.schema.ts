import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceProtocolWhereUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolWhereUniqueInput, Prisma.MaintenanceProtocolWhereUniqueInput> = z.object({
  id: z.string()
}).strict();
export const MaintenanceProtocolWhereUniqueInputObjectZodSchema = z.object({
  id: z.string()
}).strict();
