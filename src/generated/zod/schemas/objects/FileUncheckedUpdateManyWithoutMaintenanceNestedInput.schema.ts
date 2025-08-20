import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileCreateWithoutMaintenanceInputObjectSchema } from './FileCreateWithoutMaintenanceInput.schema';
import { FileUncheckedCreateWithoutMaintenanceInputObjectSchema } from './FileUncheckedCreateWithoutMaintenanceInput.schema';
import { FileCreateOrConnectWithoutMaintenanceInputObjectSchema } from './FileCreateOrConnectWithoutMaintenanceInput.schema';
import { FileUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema } from './FileUpsertWithWhereUniqueWithoutMaintenanceInput.schema';
import { FileCreateManyMaintenanceInputEnvelopeObjectSchema } from './FileCreateManyMaintenanceInputEnvelope.schema';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema';
import { FileUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema } from './FileUpdateWithWhereUniqueWithoutMaintenanceInput.schema';
import { FileUpdateManyWithWhereWithoutMaintenanceInputObjectSchema } from './FileUpdateManyWithWhereWithoutMaintenanceInput.schema';
import { FileScalarWhereInputObjectSchema } from './FileScalarWhereInput.schema'

export const FileUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema: z.ZodType<Prisma.FileUncheckedUpdateManyWithoutMaintenanceNestedInput, Prisma.FileUncheckedUpdateManyWithoutMaintenanceNestedInput> = z.object({
  create: z.union([z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => FileCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => FileCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => FileUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => FileCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => FileUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => FileUpdateManyWithWhereWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUpdateManyWithWhereWithoutMaintenanceInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => FileScalarWhereInputObjectSchema), z.lazy(() => FileScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const FileUncheckedUpdateManyWithoutMaintenanceNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => FileCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => FileCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => FileUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => FileCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => FileUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => FileUpdateManyWithWhereWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUpdateManyWithWhereWithoutMaintenanceInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => FileScalarWhereInputObjectSchema), z.lazy(() => FileScalarWhereInputObjectSchema).array()]).optional()
}).strict();
