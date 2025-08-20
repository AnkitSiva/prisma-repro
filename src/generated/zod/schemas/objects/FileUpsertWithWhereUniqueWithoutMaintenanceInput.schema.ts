import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema';
import { FileUpdateWithoutMaintenanceInputObjectSchema } from './FileUpdateWithoutMaintenanceInput.schema';
import { FileUncheckedUpdateWithoutMaintenanceInputObjectSchema } from './FileUncheckedUpdateWithoutMaintenanceInput.schema';
import { FileCreateWithoutMaintenanceInputObjectSchema } from './FileCreateWithoutMaintenanceInput.schema';
import { FileUncheckedCreateWithoutMaintenanceInputObjectSchema } from './FileUncheckedCreateWithoutMaintenanceInput.schema'

export const FileUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.FileUpsertWithWhereUniqueWithoutMaintenanceInput, Prisma.FileUpsertWithWhereUniqueWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => FileUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedUpdateWithoutMaintenanceInputObjectSchema)]),
  create: z.union([z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const FileUpsertWithWhereUniqueWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => FileUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedUpdateWithoutMaintenanceInputObjectSchema)]),
  create: z.union([z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
