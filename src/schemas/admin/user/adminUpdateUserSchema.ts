import { z } from "zod";
import { GenderType, RoleType } from "../../../types/user.type.ts";
import { phoneRegex } from "../../auth/signUpSchema.ts";

export const adminUpdateUserSchema = z.object({
    // optional() 은 undefined를 허용하겠다는 조건 메서드
    // 이게 BE에서는 아무런 문제가 없었음
    // 하지만 FE에서는 input과 연결을 지기에 "인풋에 입력된 값이 없음 -> 빈 string(값이 있음)"으로 되는 게 문제
    password: z.union([z.literal(""), z.string().min(6, "비밀번호는 6자 이상 입력해주세요.")]).optional(),
    nickName: z
        .string()
        .min(2, "닉네임은 2자 이상 입력해주세요.")
        .max(10, "닉네임은 최대 10자 까지 가능합니다."),
    email: z.email("올바른 이메일 형식이 아닙니다."),
    phoneNumber: z.string().regex(phoneRegex, "올바른 전화번호 형식이 아닙니다."),
    gender: z.enum(GenderType),
    role: z.enum(RoleType),
});

export type AdminUpdateUserInputType = z.infer<typeof adminUpdateUserSchema>;
