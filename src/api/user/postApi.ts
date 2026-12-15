import axiosInstance from "../axiosInstance.ts";
import type { CreatePostInputType } from "../../schemas/post/createPostSchema.ts";
import type { Post, Vote } from "../../types/post.type.ts";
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

const fetchPostById = async (id: number): Promise<{
    post: Post;
    vote: Vote;
}> => {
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

const votePost = async (id: number, option: 1 | 2) => {
    // 백엔드에게 전달만 하여 실행시키고, 돌려받는 값은 버릴 것임 필요가 없어서
    await axiosInstance.post(`/post/${id}/vote`, { option });
}

const cancelVote = async (id: number) => {
    await axiosInstance.delete(`/post/${id}/vote`);
}

export default {
    fetchPostList,
    createPost,
    fetchPostById,
    updatePost,
    deletePost,
    votePost,
    cancelVote,
};
