import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateScalarWhereInputObjectSchema } from './MaintenanceAnswerDateScalarWhereInput.schema';
import { MaintenanceAnswerDateUpdateManyMutationInputObjectSchema } from './MaintenanceAnswerDateUpdateManyMutationInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolInput.schema'

export const MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInput, Prisma.MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerDateUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerDateUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolInputObjectSchema)])
}).strict();
