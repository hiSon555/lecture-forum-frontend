import { z } from "zod";

export const replySchema = z.object({
    content: z.string().min(1, "댓글은 최소한 한 글자 이상 입력해야 합니다."),
});

export type ReplyInputType = z.infer<typeof replySchema>;