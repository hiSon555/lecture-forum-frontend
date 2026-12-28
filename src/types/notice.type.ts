export type Notice = {
    id: number;
    createdAt: Date;
    updatedAt: Date | null;
    deletedAt: Date | null;
    title: string;
    content: string;
    views: number;
};