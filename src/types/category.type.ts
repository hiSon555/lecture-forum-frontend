export const CategoryState = {
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE",
} as const;

export type CategoryState = (typeof CategoryState)[keyof typeof CategoryState];

export type Category = {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    status: CategoryState;
};