import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanScalarWhereInputObjectSchema } from './MaintenanceAnswerBooleanScalarWhereInput.schema';
import { MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema } from './MaintenanceAnswerBooleanUpdateManyMutationInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolInput.schema'

export const MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolInputObjectSchema)])
}).strict();
