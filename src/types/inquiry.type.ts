import type { User } from "./user.type.ts";

export type InquiryType = {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    title: string;
    content: string;
    answer: string | null;
    answeredAt: Date | null;
    userId: number;
    user?: Pick<User, "id" | "nickName">
};