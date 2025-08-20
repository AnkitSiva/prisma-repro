import { z } from 'zod';
// prettier-ignore
export const CustomerInputSchema = z.object({
    name: z.string(),
    address: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    contactPerson: z.string().optional().nullable(),
    company: z.unknown(),
    companyId: z.string(),
    equipment: z.array(z.unknown())
}).strict();

export type CustomerInputType = z.infer<typeof CustomerInputSchema>;
