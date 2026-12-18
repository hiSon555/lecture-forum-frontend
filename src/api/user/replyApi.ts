import axiosInstance from "../axiosInstance.ts";
import type { PaginationResponseType } from "../../types/common.type.ts";
import type { Reply } from "../../types/reply.type.ts";
import type { ReplyInputType } from "../../schemas/reply/replySchema.ts";

const fetchReplyList = async (postId: number, page: number, size: number): Promise<PaginationResponseType<Reply>> => {
    const response = await axiosInstance.get(`/reply/${postId}`, {
        params: {
            page,
            size
        }
    });
    return response.data.data;
}

const createReply = async (postId: number, input: ReplyInputType): Promise<Reply> => {
    const response = await axiosInstance.post(`/reply/${postId}`, input);
    return response.data.data;
};

const updateReply = async (replyId: number, input: ReplyInputType): Promise<Reply> => {
    const response = await axiosInstance.put(`/reply/${replyId}`, input);
    return response.data.data;
}

const deleteReply = async (replyId: number) => {
    await axiosInstance.delete(`/reply/${replyId}`);
};

export default {
    fetchReplyList,
    createReply,
    updateReply,
    deleteReply,
};