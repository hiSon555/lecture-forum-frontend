import axiosInstance from "../axiosInstance.ts";
import type { PaginationResponseType } from "../../types/common.type.ts";
import type { Inquiry } from "../../types/inquiry.ts";
import type { InquiryInputType } from "../../schemas/inquiry/InquirySchema.ts";

const getInquiryList = async (
    page: number,
    size: number,
): Promise<PaginationResponseType<Inquiry>> => {
    const response = await axiosInstance.get("/inquiry", {
        params: {
            page,
            size,
        },
    });
    return response.data.data;
};

const getInquiry = async (id: number): Promise<Inquiry> => {
    const response = await axiosInstance.get(`/inquiry/${id}`, {});
    return response.data.data;
};

const createInquiry = async (input: InquiryInputType): Promise<Inquiry> => {
    const response = await axiosInstance.post("/inquiry", input);
    return response.data.data;
};

const updateInquiry = async (id: number, input: InquiryInputType): Promise<Inquiry> => {
    const response = await axiosInstance.patch(`/inquiry/${id}`, input);
    return response.data.data;
}

const deleteInquiry = async (id: number): Promise<void> => {
   await axiosInstance.delete(`/inquiry${id}`);
};

export default {
    getInquiryList,
    getInquiry,
    createInquiry,
    updateInquiry,
    deleteInquiry,
};
