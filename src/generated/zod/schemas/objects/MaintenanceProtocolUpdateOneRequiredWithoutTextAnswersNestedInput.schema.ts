import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUpsertWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUpsertWithoutTextAnswersInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateToOneWithWhereWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUpdateToOneWithWhereWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInput.schema'

export const MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInput, Prisma.MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutTextAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceProtocolUpsertWithoutTextAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateToOneWithWhereWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema)]).optional()
}).strict();
export const MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutTextAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceProtocolUpsertWithoutTextAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateToOneWithWhereWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema)]).optional()
}).strict();
