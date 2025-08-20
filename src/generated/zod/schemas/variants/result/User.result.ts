import { z } from 'zod';
import { UserRoleSchema } from '../../enums/UserRole.schema';
// prettier-ignore
export const UserResultSchema = z.object({
    id: z.string(),
    name: z.string().nullable(),
    email: z.string(),
    emailVerified: z.date().nullable(),
    image: z.string().nullable(),
    role: UserRoleSchema,
    accounts: z.array(z.unknown()),
    sessions: z.array(z.unknown()),
    company: z.unknown(),
    companyId: z.string(),
    assignedMaintenances: z.array(z.unknown()),
    createdProtocols: z.array(z.unknown()),
    maintenanceAuditLogs: z.array(z.unknown())
}).strict();

export type UserResultType = z.infer<typeof UserResultSchema>;
