import type { User } from "./user.type.ts";
import type { Category } from "./category.type.ts";

export type Post = {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    title: string;
    content: string;
    views: number;
    option1Text: string | null;
    option2Text: string | null;
    userId: number;
    categoryId: number;
    user?: Pick<User, "id" | "nickName">;
    category?: Pick<Category, "id" | "name">;
    _count?: { replies: number; votes: number };
};

export type Vote = {
    option1Count: number;
    option2Count: number;
    totalCount: number;
    hasVoted: boolean;
};
