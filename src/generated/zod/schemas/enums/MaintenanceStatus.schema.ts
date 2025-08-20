import { z } from 'zod';

export const MaintenanceStatusSchema = z.enum(['SCHEDULING', 'PLANNED', 'UNDER_REVIEW', 'COMPLETED'])