
// axiosInstance라는 도구를 기반으로 해서, adminCategory에 특화된 도구를 재제작할 것임
import axiosInstance from "../axiosInstance.ts";
import type { Category } from "../../types/category.type.ts";
import type { AdminCreateCategoryInputType } from "../../schemas/admin/category/adminCreateCategorySchema.ts";

const fetchCategoryList = async (): Promise<Category[]> => {
    const response = await axiosInstance.get("admin/category");
    return response.data.data;
};

const fetchCategoryById = async (id: number): Promise<Category> => {
    const response = await axiosInstance.patch(`admin/category/edit/${id}`, data);
    return response.data.data;
};


const createCategory = async (input: AdminCreateCategoryInputType): Promise<Category> => {
    const response = await axiosInstance.post("/admin/category", input);
    return response.data.data;
};

const toggleCategoryStatus = async (id: number): Promise<Category> => {
    const response = await axiosInstance.patch(`admin/category/${id}/toggle`);
    return response.data.data;
}

export default {
    fetchCategoryList,
    fetchCategoryById,
    createCategory,
    toggleCategoryStatus,

};