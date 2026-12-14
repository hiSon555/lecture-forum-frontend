import axiosInstance from "../axiosInstance.ts";
import type { CreatePostInputType } from "../../schemas/post/createPostSchema.ts";
import type { Post } from "../../types/post.type.ts";
import type { PaginationResponseType } from "../../types/common.type.ts";
import type {UpdatePostInputType} from "../../schemas/post/updatePostSchema.ts";

const createPost = async (input: CreatePostInputType): Promise<Post> => {
    const response = await axiosInstance.post("/post", input);
    return response.data.data;
};

const fetchPostList = async (
    categoryId: number | undefined,
    page: number,
    size: number,
): Promise<PaginationResponseType<Post>> => {
    const response = await axiosInstance.get("/post", { params: { categoryId, page, size } });
    return response.data.data;
};

const fetchPostById = async (id: number | undefined): Promise<Post> => {
    const response = await axiosInstance.get(`/post/${id}`);
    return response.data.data;
}

const updatePost = async (id: number, input: UpdatePostInputType): Promise<Post> => {
    const response = await axiosInstance.patch(`/post/${id}`, input);
    return response.data.data;
}

const deletePost = async (id: number): Promise<Post> => {
    const response = await axiosInstance.delete(`/post/${id}`);
    return response.data.data;
}

export default {
    fetchPostList,
    createPost,
    fetchPostById,
    updatePost,
    deletePost,
};
