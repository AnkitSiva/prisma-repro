import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutFilesInputObjectSchema } from './MaintenanceCreateWithoutFilesInput.schema';
import { MaintenanceUncheckedCreateWithoutFilesInputObjectSchema } from './MaintenanceUncheckedCreateWithoutFilesInput.schema';
import { MaintenanceCreateOrConnectWithoutFilesInputObjectSchema } from './MaintenanceCreateOrConnectWithoutFilesInput.schema';
import { MaintenanceUpsertWithoutFilesInputObjectSchema } from './MaintenanceUpsertWithoutFilesInput.schema';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateToOneWithWhereWithoutFilesInputObjectSchema } from './MaintenanceUpdateToOneWithWhereWithoutFilesInput.schema';
import { MaintenanceUpdateWithoutFilesInputObjectSchema } from './MaintenanceUpdateWithoutFilesInput.schema';
import { MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutFilesInput.schema'

export const MaintenanceUpdateOneWithoutFilesNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateOneWithoutFilesNestedInput, Prisma.MaintenanceUpdateOneWithoutFilesNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutFilesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutFilesInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceUpsertWithoutFilesInputObjectSchema).optional(),
  disconnect: z.union([z.boolean(), z.lazy(() => MaintenanceWhereInputObjectSchema)]).optional(),
  delete: z.union([z.boolean(), z.lazy(() => MaintenanceWhereInputObjectSchema)]).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateToOneWithWhereWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUpdateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema)]).optional()
}).strict();
export const MaintenanceUpdateOneWithoutFilesNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutFilesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutFilesInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceUpsertWithoutFilesInputObjectSchema).optional(),
  disconnect: z.union([z.boolean(), z.lazy(() => MaintenanceWhereInputObjectSchema)]).optional(),
  delete: z.union([z.boolean(), z.lazy(() => MaintenanceWhereInputObjectSchema)]).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateToOneWithWhereWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUpdateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutFilesInputObjectSchema)]).optional()
}).strict();
