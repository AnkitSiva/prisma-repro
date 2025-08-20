import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceUpdateWithoutFilesInputObjectSchema } from './MaintenanceUpdateWithoutFilesInput.schema';
import { MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutFilesInput.schema';
import { MaintenanceCreateWithoutFilesInputObjectSchema } from './MaintenanceCreateWithoutFilesInput.schema';
import { MaintenanceUncheckedCreateWithoutFilesInputObjectSchema } from './MaintenanceUncheckedCreateWithoutFilesInput.schema';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema'

export const MaintenanceUpsertWithoutFilesInputObjectSchema: z.ZodType<Prisma.MaintenanceUpsertWithoutFilesInput, Prisma.MaintenanceUpsertWithoutFilesInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutFilesInputObjectSchema)]),
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceUpsertWithoutFilesInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutFilesInputObjectSchema)]),
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
