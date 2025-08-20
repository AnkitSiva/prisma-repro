import { z } from 'zod';
import { MaintenanceStatusSchema } from '../../enums/MaintenanceStatus.schema';
// prettier-ignore
export const MaintenanceInputSchema = z.object({
    scheduledAt: z.date().optional().nullable(),
    completedAt: z.date().optional().nullable(),
    status: MaintenanceStatusSchema,
    notes: z.string().optional().nullable(),
    equipment: z.unknown(),
    equipmentId: z.string(),
    maintenanceType: z.unknown(),
    maintenanceTypeId: z.string(),
    assignedTo: z.unknown().optional().nullable(),
    assignedToId: z.string().optional().nullable(),
    files: z.array(z.unknown()),
    protocols: z.array(z.unknown()),
    auditLogs: z.array(z.unknown())
}).strict();

export type MaintenanceInputType = z.infer<typeof MaintenanceInputSchema>;
