import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutFilesInputObjectSchema } from './MaintenanceCreateWithoutFilesInput.schema';
import { MaintenanceUncheckedCreateWithoutFilesInputObjectSchema } from './MaintenanceUncheckedCreateWithoutFilesInput.schema';
import { MaintenanceCreateOrConnectWithoutFilesInputObjectSchema } from './MaintenanceCreateOrConnectWithoutFilesInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema'

export const MaintenanceCreateNestedOneWithoutFilesInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateNestedOneWithoutFilesInput, Prisma.MaintenanceCreateNestedOneWithoutFilesInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutFilesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutFilesInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceCreateNestedOneWithoutFilesInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutFilesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutFilesInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional()
}).strict();
