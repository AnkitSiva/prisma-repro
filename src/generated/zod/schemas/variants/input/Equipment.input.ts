import { z } from 'zod';
// prettier-ignore
export const EquipmentInputSchema = z.object({
    name: z.string(),
    description: z.string().optional().nullable(),
    mainPhotoUrl: z.string().optional().nullable(),
    customer: z.unknown(),
    customerId: z.string(),
    files: z.array(z.unknown()),
    maintenances: z.array(z.unknown()),
    maintenanceTypes: z.array(z.unknown())
}).strict();

export type EquipmentInputType = z.infer<typeof EquipmentInputSchema>;
