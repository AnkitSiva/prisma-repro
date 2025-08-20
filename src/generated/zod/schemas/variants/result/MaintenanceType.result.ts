import { z } from 'zod';
import { IntervalTypeSchema } from '../../enums/IntervalType.schema';
// prettier-ignore
export const MaintenanceTypeResultSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string().nullable(),
    intervalType: IntervalTypeSchema,
    intervalValue: z.number().int(),
    createdAt: z.date(),
    updatedAt: z.date(),
    equipment: z.unknown(),
    equipmentId: z.string(),
    questions: z.array(z.unknown()),
    maintenances: z.array(z.unknown())
}).strict();

export type MaintenanceTypeResultType = z.infer<typeof MaintenanceTypeResultSchema>;
