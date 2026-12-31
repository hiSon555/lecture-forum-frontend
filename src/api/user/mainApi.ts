import axiosInstance from "../axiosInstance.ts";
import type { User } from "../../types/user.type.ts";
import type { Post } from "../../types/post.type.ts";
import type { Notice } from "../../types/notice.type.ts";

const getDashboard = async (): Promise<{
    userList: User[];
    postList: Post[];
    noticeList: Notice[];
    // 좌상단 테이블 코드드드
}> => {
    const response = await axiosInstance.get("/main");
    return response.data.data;
};

export default {
    getDashboard,
};
