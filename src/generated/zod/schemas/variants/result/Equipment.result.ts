import { z } from 'zod';
// prettier-ignore
export const EquipmentResultSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string().nullable(),
    mainPhotoUrl: z.string().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
    customer: z.unknown(),
    customerId: z.string(),
    files: z.array(z.unknown()),
    maintenances: z.array(z.unknown()),
    maintenanceTypes: z.array(z.unknown())
}).strict();

export type EquipmentResultType = z.infer<typeof EquipmentResultSchema>;
