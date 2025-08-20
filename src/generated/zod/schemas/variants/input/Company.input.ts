import { z } from 'zod';
// prettier-ignore
export const CompanyInputSchema = z.object({
    name: z.string(),
    address: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    users: z.array(z.unknown()),
    customers: z.array(z.unknown())
}).strict();

export type CompanyInputType = z.infer<typeof CompanyInputSchema>;
