import { z } from 'zod';

export const IntervalTypeSchema = z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY', 'MANUAL'])