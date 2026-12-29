import axiosInstance from "../axiosInstance.ts";
import type { NoticeInputType } from "../../schemas/notice/noticeSchema.ts";
import type { Notice } from "../../types/notice.type.ts";

const createNotice = async (input: NoticeInputType): Promise<Notice> => {
    const response = await axiosInstance.post("/admin/notice", input);
    return response.data.data;
};

const updateNotice = async (id: number, input: NoticeInputType): Promise<Notice> => {
    const response = await axiosInstance.patch(`/admin/notice/${id}`, input);
    return response.data.data;
};

const deleteNotice = async (id: number): Promise<void> => {
    await axiosInstance.delete(`/admin/notice/${id}`);
};

export default {
    createNotice,
    updateNotice,
    deleteNotice,
};
