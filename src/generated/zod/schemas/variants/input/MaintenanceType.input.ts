import { z } from 'zod';
import { IntervalTypeSchema } from '../../enums/IntervalType.schema';
// prettier-ignore
export const MaintenanceTypeInputSchema = z.object({
    name: z.string(),
    description: z.string().optional().nullable(),
    intervalType: IntervalTypeSchema,
    intervalValue: z.number().int(),
    equipment: z.unknown(),
    equipmentId: z.string(),
    questions: z.array(z.unknown()),
    maintenances: z.array(z.unknown())
}).strict();

export type MaintenanceTypeInputType = z.infer<typeof MaintenanceTypeInputSchema>;
