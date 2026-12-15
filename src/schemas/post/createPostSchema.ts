import { z } from "zod";

// createPostSchema는 option1Text를 사용자가 입력했다면, option2Text도 존재하는지 체크해줘야 함
// 회원가입 시에 password 항목과 passwordConfirm 항목의 값이 같은지 체크했던 것과 유사함
export const createPostSchema = z
    .object({
        title: z.string().min(1, "제목을 입력해주세요."),
        content: z.string().min(1, "내용을 입력해주세요."),
        categoryId: z.number().positive("유효한 카테고리 ID가 필요합니다."),
        option1Text: z
            .union([
                z.literal(""),
                z.string().max(50, "투표 선택지의 내용은 50자 이하로 등록해주세요."),
            ])
            .optional(),
        option2Text: z
            .union([
                z.literal(""),
                z.string().max(50, "투표 선택지의 내용은 50자 이하로 등록해주세요."),
            ])
            .optional(),
    })
    // .refine(함수)
    // .refine(data => {})  data 자리에는 사용자가 입력한 값이 들어옴
    .refine(
        data => {
            const has0pt1 = !!data.option1Text?.trim();
            const has0pt2 = !!data.option2Text?.trim();
            return has0pt1 === has0pt2;
        },
        {
            path: ["root"],
            message: "투표 기능을 사용하려면 1번 항목과 2번 항목을 모두 입력해야 합니다.",
        },
    );

export type CreatePostInputType = z.infer<typeof createPostSchema>;