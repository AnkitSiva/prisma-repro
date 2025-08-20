import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema';
import { FileUpdateWithoutMaintenanceInputObjectSchema } from './FileUpdateWithoutMaintenanceInput.schema';
import { FileUncheckedUpdateWithoutMaintenanceInputObjectSchema } from './FileUncheckedUpdateWithoutMaintenanceInput.schema'

export const FileUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.FileUpdateWithWhereUniqueWithoutMaintenanceInput, Prisma.FileUpdateWithWhereUniqueWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => FileUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedUpdateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const FileUpdateWithWhereUniqueWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => FileUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedUpdateWithoutMaintenanceInputObjectSchema)])
}).strict();
