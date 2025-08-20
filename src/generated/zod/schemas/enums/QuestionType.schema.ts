import { z } from 'zod';

export const QuestionTypeSchema = z.enum(['BOOLEAN', 'TEXT', 'DATE'])