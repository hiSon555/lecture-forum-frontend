import type { PaginationResponseType } from "../../types/common.type.ts";
import type { Notice } from "../../types/notice.type.ts";
import axiosInstance from "../axiosInstance.ts";

const getNotice = async (page: number, size: number,): Promise<PaginationResponseType<Notice>> => {
    const response = await axiosInstance.get(`/notice`, {
        params: {page, size}
    });
    return response.data.data
}

const getNoticeById = async (id: string): Promise<Notice> => {
    const response = await axiosInstance.get(`/notice/${id}`);
    return response.data.data
}

export default {
    getNotice,
    getNoticeById,
}