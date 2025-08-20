import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema';
import { FileUpdateWithoutEquipmentInputObjectSchema } from './FileUpdateWithoutEquipmentInput.schema';
import { FileUncheckedUpdateWithoutEquipmentInputObjectSchema } from './FileUncheckedUpdateWithoutEquipmentInput.schema';
import { FileCreateWithoutEquipmentInputObjectSchema } from './FileCreateWithoutEquipmentInput.schema';
import { FileUncheckedCreateWithoutEquipmentInputObjectSchema } from './FileUncheckedCreateWithoutEquipmentInput.schema'

export const FileUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.FileUpsertWithWhereUniqueWithoutEquipmentInput, Prisma.FileUpsertWithWhereUniqueWithoutEquipmentInput> = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => FileUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedUpdateWithoutEquipmentInputObjectSchema)]),
  create: z.union([z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
export const FileUpsertWithWhereUniqueWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => FileUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedUpdateWithoutEquipmentInputObjectSchema)]),
  create: z.union([z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
