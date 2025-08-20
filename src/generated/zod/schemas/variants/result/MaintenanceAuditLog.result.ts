import { z } from 'zod';
// prettier-ignore
export const MaintenanceAuditLogResultSchema = z.object({
    id: z.string(),
    action: z.string(),
    oldValue: z.string().nullable(),
    newValue: z.string().nullable(),
    description: z.string().nullable(),
    createdAt: z.date(),
    maintenance: z.unknown(),
    maintenanceId: z.string(),
    user: z.unknown(),
    userId: z.string()
}).strict();

export type MaintenanceAuditLogResultType = z.infer<typeof MaintenanceAuditLogResultSchema>;
