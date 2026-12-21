import { z } from "zod";
import { phoneRegex } from "../auth/signUpSchema.ts";


export const updateUserSchema: Schema = z.object({
    nickName: z
        .string()
        .min(2, "닉네임은 2자 이상 입력해주세요.")
        .max(10, "닉네임은 최대 10자 까지 가능합니다."),
    email: z.email("올바른 이메일 형식이 아닙니다."),
    phoneNumber: z.string().regex(phoneRegex, "올바른 전화번호 형식이 아닙니다."),
});

export type UpdateUserInputType = z.infer<typeof updateUserSchema>;