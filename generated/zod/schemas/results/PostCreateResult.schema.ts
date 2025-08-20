import { z } from 'zod';
export const PostCreateResultSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  content: z.string().optional(),
  published: z.boolean(),
  author: z.unknown(),
  authorId: z.number().int()
});