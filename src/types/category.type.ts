export const CategoryState = {
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE",
} as const;

export type CategoryState = (typeof CategoryState)[keyof typeof CategoryState];

