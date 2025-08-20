import { z } from 'zod';
// prettier-ignore
export const PostResultSchema = z.object({
    id: z.number().int(),
    title: z.string(),
    content: z.string().nullable(),
    published: z.boolean(),
    author: z.unknown(),
    authorId: z.number().int()
}).strict();

export type PostResultType = z.infer<typeof PostResultSchema>;
