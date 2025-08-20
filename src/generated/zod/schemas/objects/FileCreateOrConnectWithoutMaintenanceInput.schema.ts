import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema';
import { FileCreateWithoutMaintenanceInputObjectSchema } from './FileCreateWithoutMaintenanceInput.schema';
import { FileUncheckedCreateWithoutMaintenanceInputObjectSchema } from './FileUncheckedCreateWithoutMaintenanceInput.schema'

export const FileCreateOrConnectWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.FileCreateOrConnectWithoutMaintenanceInput, Prisma.FileCreateOrConnectWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const FileCreateOrConnectWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
