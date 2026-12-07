import axiosInstance from "../axiosInstance.ts";
import type { User } from "../../types/user.type.ts";

const fetchUserList = async (
    page: number,
    size: number,
): Promise<{ page: number; size: number; list: User[]; total: number }> => {
    // axiosInstance.방식(주소, 옵션);
    const response = await axiosInstance.get("/admin/user", { params: { page, size } });
    return response.data.data;
};

export default {
    fetchUserList,
};
