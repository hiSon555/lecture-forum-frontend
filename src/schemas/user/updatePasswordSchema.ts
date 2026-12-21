import type { UpdateUserInputType } from "./updateUserSchema.ts";
import { z } from "zod";

export const updatePasswordSchema = z.object({
    prevPassword: z.string().min(6, "현재 비밀번호는 필수값입니다."),
    nextPassword: z.string().min(6, "바꿀 비밀번호는 필수값입니다."),
    confirmPassword: z.string().min(1, "새로운 비밀번호를 다시 입력해주세요."),
})
    .refine((data) => data.nextPassword === data.confirmPassword, {
        path: ["confirmPassword"],
        message: "비밀번호가 일치하지 않습니다."
    });

export type UpdatePasswordInputType = z.infer<UpdateUserInputType>;