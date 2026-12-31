import type { Post } from "../../types/post.type.ts";
import type { InquiryType } from "../../types/inquiry.type.ts";
import type { User } from "../../types/user.type.ts";
import axiosInstance from "../axiosInstance.ts";

const getDashboardAdmin = async (): Promise<{
    userList: User[];
    postList: Post[];
    inquiryList: InquiryType[];
}> => {
    const response = await axiosInstance.get("/admin/dashboard");
    return response.data.data;
};


export default {
    getDashboardAdmin,
};
