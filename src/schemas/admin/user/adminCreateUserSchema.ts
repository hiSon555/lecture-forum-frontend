import { z } from "zod";
import { GenderType, RoleType } from "../../../types/user.type.ts";
import { phoneRegex } from "../../auth/signUpSchema.ts";

export const adminCreateUserSchema = z.object({
    username: z.string().min(4, "아이디는 4자 이상 입력해주세요."),
    password: z.string().min(6, "비밀번호는 6자 이상 입력해주세요."),
    nickName: z
        .string()
        .min(2, "닉네임은 2자 이상 입력해주세요.")
        .max(10, "닉네임은 최대 10자 까지 가능합니다."),
    email: z.email("올바른 이메일 형식이 아닙니다."),
    phoneNumber: z.string().regex(phoneRegex, "올바른 전화번호 형식이 아닙니다."),
    gender: z.enum(GenderType),
    role: z.enum(RoleType),
});

export type AdminCreateUserInputType = z.infer<typeof adminCreateUserSchema>;