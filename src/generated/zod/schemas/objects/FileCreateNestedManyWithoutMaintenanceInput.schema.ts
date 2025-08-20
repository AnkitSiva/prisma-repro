import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileCreateWithoutMaintenanceInputObjectSchema } from './FileCreateWithoutMaintenanceInput.schema';
import { FileUncheckedCreateWithoutMaintenanceInputObjectSchema } from './FileUncheckedCreateWithoutMaintenanceInput.schema';
import { FileCreateOrConnectWithoutMaintenanceInputObjectSchema } from './FileCreateOrConnectWithoutMaintenanceInput.schema';
import { FileCreateManyMaintenanceInputEnvelopeObjectSchema } from './FileCreateManyMaintenanceInputEnvelope.schema';
import { FileWhereUniqueInputObjectSchema } from './FileWhereUniqueInput.schema'

export const FileCreateNestedManyWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.FileCreateNestedManyWithoutMaintenanceInput, Prisma.FileCreateNestedManyWithoutMaintenanceInput> = z.object({
  create: z.union([z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => FileCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => FileCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => FileCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const FileCreateNestedManyWithoutMaintenanceInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => FileUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => FileCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => FileCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => FileCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => FileWhereUniqueInputObjectSchema), z.lazy(() => FileWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
