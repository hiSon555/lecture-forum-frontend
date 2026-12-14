import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Post } from "../../../types/post.type.ts";
import postApi from "../../../api/user/postApi.ts";
import {
    DetailContent,
    DetailHeader,
    DetailWrapper,
    PostContainer,
    PostInfo,
    PostTitle,
} from "../../../styles/PostStyle.tsx";
import { AdminButtonGroup } from "../../../styles/AdminStyles.ts";
import Button from "../../../components/common/button/Button.tsx";
import { useAuthStore } from "../../../stores/authStore.ts";

function PostDetailPage() {
    // 글 상세 화면
    const { id } = useParams<string>();
    const { user } = useAuthStore();
    const navigate = useNavigate();

    const [post, setPost] = useState<Post | null>(null);
    
    useEffect(() => {
        const loadPost = async () => {
            const parseId = Number(id);
            if (isNaN(parseId)) return;

            try {
                const result = await postApi.fetchPostById(Number(parseId));
                setPost(result);
            } catch (err) {
                console.log(err);
                alert("게시글을 불러오는데 실패했습니다.");
            }
        };

        loadPost().then();
    }, [id]);

    if (!post) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{post.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                <b>작성자명 : {post.user?.nickName}</b>
                            </span>
                            <span>
                                {new Date(post.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                        </div>
                        <div className={"right-info"}>
                            <span>조회수 : {post.views}</span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{post.content}</DetailContent>
                <AdminButtonGroup $align={"right"}>
                    <Button color={"secondary"} variant={"contained"} onClick={() => navigate(-1)}>목록으로</Button>
                    {user?.id === post.userId && (
                        <>
                            <Button color={"warning"} variant={"contained"} onClick={() => navigate(`/post/update/${post.id}`)}>수정</Button>
                            <Button color={"error"} variant={"contained"}>삭제</Button>
                        </>
                    )}
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}

export default PostDetailPage;