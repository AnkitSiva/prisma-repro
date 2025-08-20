import { z } from 'zod';
// prettier-ignore
export const CustomerResultSchema = z.object({
    id: z.string(),
    name: z.string(),
    address: z.string().nullable(),
    email: z.string().nullable(),
    phone: z.string().nullable(),
    contactPerson: z.string().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
    company: z.unknown(),
    companyId: z.string(),
    equipment: z.array(z.unknown())
}).strict();

export type CustomerResultType = z.infer<typeof CustomerResultSchema>;
