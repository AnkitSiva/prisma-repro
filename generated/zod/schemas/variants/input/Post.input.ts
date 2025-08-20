import { z } from 'zod';
// prettier-ignore
export const PostInputSchema = z.object({
    title: z.string(),
    content: z.string().optional().nullable(),
    published: z.boolean(),
    author: z.unknown(),
    authorId: z.number().int()
}).strict();

export type PostInputType = z.infer<typeof PostInputSchema>;
