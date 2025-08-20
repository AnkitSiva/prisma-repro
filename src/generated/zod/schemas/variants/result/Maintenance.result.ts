import { z } from 'zod';
import { MaintenanceStatusSchema } from '../../enums/MaintenanceStatus.schema';
// prettier-ignore
export const MaintenanceResultSchema = z.object({
    id: z.string(),
    scheduledAt: z.date().nullable(),
    completedAt: z.date().nullable(),
    status: MaintenanceStatusSchema,
    notes: z.string().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
    equipment: z.unknown(),
    equipmentId: z.string(),
    maintenanceType: z.unknown(),
    maintenanceTypeId: z.string(),
    assignedTo: z.unknown().nullable(),
    assignedToId: z.string().nullable(),
    files: z.array(z.unknown()),
    protocols: z.array(z.unknown()),
    auditLogs: z.array(z.unknown())
}).strict();

export type MaintenanceResultType = z.infer<typeof MaintenanceResultSchema>;
