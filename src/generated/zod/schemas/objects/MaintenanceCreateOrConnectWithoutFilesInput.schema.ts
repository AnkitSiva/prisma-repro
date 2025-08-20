import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceCreateWithoutFilesInputObjectSchema } from './MaintenanceCreateWithoutFilesInput.schema';
import { MaintenanceUncheckedCreateWithoutFilesInputObjectSchema } from './MaintenanceUncheckedCreateWithoutFilesInput.schema'

export const MaintenanceCreateOrConnectWithoutFilesInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateOrConnectWithoutFilesInput, Prisma.MaintenanceCreateOrConnectWithoutFilesInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutFilesInputObjectSchema)])
}).strict();
export const MaintenanceCreateOrConnectWithoutFilesInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutFilesInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutFilesInputObjectSchema)])
}).strict();
