export type Inquiry = {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    title: string;
    content: string;
    answer: string | null;
    answeredAt: Date | null;
    userId: number;
};