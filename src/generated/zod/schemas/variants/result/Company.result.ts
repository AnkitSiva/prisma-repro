import { z } from 'zod';
// prettier-ignore
export const CompanyResultSchema = z.object({
    id: z.string(),
    name: z.string(),
    address: z.string().nullable(),
    email: z.string().nullable(),
    phone: z.string().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
    users: z.array(z.unknown()),
    customers: z.array(z.unknown())
}).strict();

export type CompanyResultType = z.infer<typeof CompanyResultSchema>;
