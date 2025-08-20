import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema';
import { FileCreateWithoutEquipmentInputObjectSchema } from './FileCreateWithoutEquipmentInput.schema';
import { FileUncheckedCreateWithoutEquipmentInputObjectSchema } from './FileUncheckedCreateWithoutEquipmentInput.schema'

export const FileCreateOrConnectWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.FileCreateOrConnectWithoutEquipmentInput, Prisma.FileCreateOrConnectWithoutEquipmentInput> = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
export const FileCreateOrConnectWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => FileWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
