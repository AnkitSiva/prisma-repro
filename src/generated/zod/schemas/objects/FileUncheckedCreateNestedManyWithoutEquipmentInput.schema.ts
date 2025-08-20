import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileCreateWithoutEquipmentInputObjectSchema } from './FileCreateWithoutEquipmentInput.schema';
import { FileUncheckedCreateWithoutEquipmentInputObjectSchema } from './FileUncheckedCreateWithoutEquipmentInput.schema';
import { FileCreateOrConnectWithoutEquipmentInputObjectSchema } from './FileCreateOrConnectWithoutEquipmentInput.schema';
import { FileCreateManyEquipmentInputEnvelopeObjectSchema } from './FileCreateManyEquipmentInputEnvelope.schema';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema'

export const FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.FileUncheckedCreateNestedManyWithoutEquipmentInput, Prisma.FileUncheckedCreateNestedManyWithoutEquipmentInput> = z.object({
  create: z.union([z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => FileCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => FileCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => FileCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const FileUncheckedCreateNestedManyWithoutEquipmentInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => FileCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => FileCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => FileCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
