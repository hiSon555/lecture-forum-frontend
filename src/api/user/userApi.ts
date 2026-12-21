import axiosInstance from "../axiosInstance.ts";
import type { UpdateUserInputType } from "../../schemas/user/updateUserSchema.ts";
import type { User } from "../../types/user.type.ts";

const getMe = async (): Promise<User> => {
    const response = await axiosInstance.get("/user/user");
    return response.data.data;
};

const updateUser = async (input: UpdateUserInputType): Promise<User> => {
    const response = await axiosInstance.patch("/user", input);
    return response.data.data;
};

export default {
    getMe,
    updateUser,
};
