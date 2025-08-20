import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextScalarWhereInputObjectSchema } from './MaintenanceAnswerTextScalarWhereInput.schema';
import { MaintenanceAnswerTextUpdateManyMutationInputObjectSchema } from './MaintenanceAnswerTextUpdateManyMutationInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolInput.schema'

export const MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInput, Prisma.MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerTextUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerTextUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolInputObjectSchema)])
}).strict();
