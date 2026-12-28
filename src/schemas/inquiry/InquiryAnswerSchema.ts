import { z } from "zod";

export const inquiryAnswerSchema = z.object({
    answer: z.string().min(1, "답변글은 필수값입니다.")
})

export type InquiryAnswerInputType = z.infer<typeof inquiryAnswerSchema>