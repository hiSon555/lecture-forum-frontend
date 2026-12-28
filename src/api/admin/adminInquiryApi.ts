import axiosInstance from "../axiosInstance.ts";
import type { PaginationResponseType } from "../../types/common.type.ts";
import type { InquiryType } from "../../types/inquiry.type.ts";
import type { InquiryAnswerInputType } from "../../schemas/inquiry/InquiryAnswerSchema.ts";

const getInquiryList = async (
    page: number,
    size: number,
): Promise<PaginationResponseType<InquiryType>> => {
    const response = await axiosInstance.get(`/admin/inquiry`, {
        params: {
            page,
            size,
        },
    });
    return response.data.data;
};

const getInquiry = async (id: number): Promise<InquiryType> => {
    const response = await axiosInstance.get(`/admin/inquiry/${id}`);
    return response.data.data;
};

const inquiryAnswer = async (id: number, input: InquiryAnswerInputType): Promise<InquiryType> => {
    const response = await axiosInstance.post(`/admin/inquiry/${id}`, input);
    return response.data.data;
};

const deleteInquiryAnswer = async (id: number): Promise<void> => {
    await axiosInstance.delete(`/admin/inquiry/${id}`);
}

export default {
    getInquiryList,
    getInquiry,
    inquiryAnswer,
    deleteInquiryAnswer,
};
