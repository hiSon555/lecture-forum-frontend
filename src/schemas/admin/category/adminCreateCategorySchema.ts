import { z } from "zod";
import { CategoryState } from "../../../types/category.type.ts";

export const adminCreateCategorySchema = z.object({
    name: z.string().min(1, "이름은 필수값입니다.").max(50, "이름은 최대 50자까지 가능합니다."),
    status: z.enum(CategoryState),
});

export type AdminCreateCategoryInputType = z.infer<typeof adminCreateCategorySchema>;
