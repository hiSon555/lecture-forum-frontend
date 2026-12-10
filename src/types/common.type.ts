
export type PaginationResponseType<T> = {
    page: number;
    size: number;
    list: T[];
    total: number;
};