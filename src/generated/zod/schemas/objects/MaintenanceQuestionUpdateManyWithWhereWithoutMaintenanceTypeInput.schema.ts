import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionScalarWhereInputObjectSchema } from './MaintenanceQuestionScalarWhereInput.schema';
import { MaintenanceQuestionUpdateManyMutationInputObjectSchema } from './MaintenanceQuestionUpdateManyMutationInput.schema';
import { MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInput, Prisma.MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
export const MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
