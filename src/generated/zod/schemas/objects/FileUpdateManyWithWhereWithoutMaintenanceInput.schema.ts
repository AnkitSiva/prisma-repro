import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileScalarWhereInputObjectSchema } from './FileScalarWhereInput.schema';
import { FileUpdateManyMutationInputObjectSchema } from './FileUpdateManyMutationInput.schema';
import { FileUncheckedUpdateManyWithoutMaintenanceInputObjectSchema } from './FileUncheckedUpdateManyWithoutMaintenanceInput.schema'

export const FileUpdateManyWithWhereWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.FileUpdateManyWithWhereWithoutMaintenanceInput, Prisma.FileUpdateManyWithWhereWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => FileScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => FileUpdateManyMutationInputObjectSchema), z.lazy(() => FileUncheckedUpdateManyWithoutMaintenanceInputObjectSchema)])
}).strict();
export const FileUpdateManyWithWhereWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => FileScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => FileUpdateManyMutationInputObjectSchema), z.lazy(() => FileUncheckedUpdateManyWithoutMaintenanceInputObjectSchema)])
}).strict();
