import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema';
import { MaintenanceUpdateWithoutFilesInputObjectSchema } from './MaintenanceUpdateWithoutFilesInput.schema';
import { MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutFilesInput.schema'

export const MaintenanceUpdateToOneWithWhereWithoutFilesInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateToOneWithWhereWithoutFilesInput, Prisma.MaintenanceUpdateToOneWithWhereWithoutFilesInput> = z.object({
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema)])
}).strict();
export const MaintenanceUpdateToOneWithWhereWithoutFilesInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema)])
}).strict();
