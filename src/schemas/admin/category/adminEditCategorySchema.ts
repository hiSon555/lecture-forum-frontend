import { z } from "zod";

export const adminEditCategorySchema = z.object({
    name: z.string().min(1, "이름은 필수값입니다.").max(50, "이름은 최대 50자까지 가능합니다."),
});

export type AdminEditCategoryInputType = z.infer<typeof adminEditCategorySchema>;
