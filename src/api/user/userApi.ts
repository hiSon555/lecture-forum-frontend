import axiosInstance from "../axiosInstance.ts";
import type { UpdateUserInputType } from "../../schemas/user/updateUserSchema.ts";
import type { User } from "../../types/user.type.ts";
import type { UpdatePasswordInputType } from "../../schemas/user/updatePasswordSchema.ts";

const getMe = async (): Promise<User> => {
    const response = await axiosInstance.get("/user/user");
    return response.data.data;
};

const updateUser = async (input: UpdateUserInputType): Promise<User> => {
    const response = await axiosInstance.patch("/user", input);
    return response.data.data;
};

// 제네릭 타입으로 제공되는 것
// Pick<부모타입, "그 중 뽑을 것들"> : 뽑을 게 많지 않을 때
// Omit<부모타입, "제외할 것들"> " 뽑을 게 많을 때

const updatePassword = async (input: Omit<UpdatePasswordInputType, "confirmPassword">): Promise<User> => {
    const response = await axiosInstance.put("/user", input);
    return response.data.data;
}



export default {
    getMe,
    updateUser,
    updatePassword,
};
