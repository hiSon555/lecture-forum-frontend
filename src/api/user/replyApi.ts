import axiosInstance from "../axiosInstance.ts";
import type { PaginationResponseType } from "../../types/common.type.ts";
import type { Reply } from "../../types/reply.type.ts";

const fetchReplyList = async (postId: number, page: number, size: number): Promise<PaginationResponseType<Reply>> => {
    const response = await axiosInstance.get(`/reply/${postId}`, {
        params: {
            page,
            size
        }
    });
    return response.data.data;
}

export default {
    fetchReplyList,
}