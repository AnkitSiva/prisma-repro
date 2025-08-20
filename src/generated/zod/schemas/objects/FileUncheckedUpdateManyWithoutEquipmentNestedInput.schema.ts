import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileCreateWithoutEquipmentInputObjectSchema } from './FileCreateWithoutEquipmentInput.schema';
import { FileUncheckedCreateWithoutEquipmentInputObjectSchema } from './FileUncheckedCreateWithoutEquipmentInput.schema';
import { FileCreateOrConnectWithoutEquipmentInputObjectSchema } from './FileCreateOrConnectWithoutEquipmentInput.schema';
import { FileUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema } from './FileUpsertWithWhereUniqueWithoutEquipmentInput.schema';
import { FileCreateManyEquipmentInputEnvelopeObjectSchema } from './FileCreateManyEquipmentInputEnvelope.schema';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema';
import { FileUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema } from './FileUpdateWithWhereUniqueWithoutEquipmentInput.schema';
import { FileUpdateManyWithWhereWithoutEquipmentInputObjectSchema } from './FileUpdateManyWithWhereWithoutEquipmentInput.schema';
import { FileScalarWhereInputObjectSchema } from './FileScalarWhereInput.schema'

export const FileUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema: z.ZodType<Prisma.FileUncheckedUpdateManyWithoutEquipmentNestedInput, Prisma.FileUncheckedUpdateManyWithoutEquipmentNestedInput> = z.object({
  create: z.union([z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => FileCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => FileCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => FileUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => FileUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => FileCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => FileUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => FileUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => FileUpdateManyWithWhereWithoutEquipmentInputObjectSchema), z.lazy(() => FileUpdateManyWithWhereWithoutEquipmentInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => FileScalarWhereInputObjectSchema), z.lazy(() => FileScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const FileUncheckedUpdateManyWithoutEquipmentNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => FileCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => FileCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => FileUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => FileUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => FileCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => FileUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => FileUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => FileUpdateManyWithWhereWithoutEquipmentInputObjectSchema), z.lazy(() => FileUpdateManyWithWhereWithoutEquipmentInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => FileScalarWhereInputObjectSchema), z.lazy(() => FileScalarWhereInputObjectSchema).array()]).optional()
}).strict();
