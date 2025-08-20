import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUpsertWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUpsertWithoutDateAnswersInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateToOneWithWhereWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUpdateToOneWithWhereWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInput.schema'

export const MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInput, Prisma.MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutDateAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceProtocolUpsertWithoutDateAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateToOneWithWhereWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema)]).optional()
}).strict();
export const MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutDateAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceProtocolUpsertWithoutDateAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateToOneWithWhereWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema)]).optional()
}).strict();
