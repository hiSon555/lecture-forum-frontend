import axiosInstance from "../axiosInstance.ts";
import type { CreatePostInputType } from "../../schemas/post/createPostSchema.ts";
import type { Post } from "../../types/post.type.ts";

const createPost = async (input: CreatePostInputType): Promise<Post> => {
    const response = await axiosInstance.post("/post", input);
    return response.data.data;
};

export default {
    createPost,
};
