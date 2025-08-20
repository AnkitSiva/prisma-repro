import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUpsertWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUpsertWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateToOneWithWhereWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUpdateToOneWithWhereWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInput.schema'

export const MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInput, Prisma.MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceProtocolUpsertWithoutBooleanAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateToOneWithWhereWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)]).optional()
}).strict();
export const MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceProtocolUpsertWithoutBooleanAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateToOneWithWhereWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)]).optional()
}).strict();
