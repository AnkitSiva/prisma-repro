import { z } from 'zod';

export const FileTypeSchema = z.enum(['IMAGE', 'PDF', 'DOCUMENT'])