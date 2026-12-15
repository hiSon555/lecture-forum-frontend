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
    user?: {
        id: number;
        nickName: string;
    },
    category?: {
        id: number;
        name: string;
    }
};

export type Vote = {
    option1Count: number;
    option2Count: number;
    totalCount: number;
    hasVoted: boolean;
}