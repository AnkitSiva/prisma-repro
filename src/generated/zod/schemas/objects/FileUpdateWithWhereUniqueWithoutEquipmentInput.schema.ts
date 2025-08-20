import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema';
import { FileUpdateWithoutEquipmentInputObjectSchema } from './FileUpdateWithoutEquipmentInput.schema';
import { FileUncheckedUpdateWithoutEquipmentInputObjectSchema } from './FileUncheckedUpdateWithoutEquipmentInput.schema'

export const FileUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.FileUpdateWithWhereUniqueWithoutEquipmentInput, Prisma.FileUpdateWithWhereUniqueWithoutEquipmentInput> = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => FileUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedUpdateWithoutEquipmentInputObjectSchema)])
}).strict();
export const FileUpdateWithWhereUniqueWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => FileUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedUpdateWithoutEquipmentInputObjectSchema)])
}).strict();
