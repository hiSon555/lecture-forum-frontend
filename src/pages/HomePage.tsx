import { useEffect, useState } from "react";
import { RoleType, type User } from "../types/user.type.ts";
import type { Post } from "../types/post.type.ts";
import type { Notice } from "../types/notice.type.ts";
import { AdminLoadingText } from "../styles/AdminStyles.ts";
import Card from "../components/common/card/Card.tsx";
import Button from "../components/common/button/Button.tsx";
import { Link } from "react-router";
import Badge from "../components/common/badge/Badge.tsx";
import {
    BoardTable,
    BoardTd,
    BoardTh,
    DashboardGrid,
    PostContainer,
    PostPageHeader,
    PostTitle,
    PostTitleLink,
    VoteCount,
} from "../styles/PostStyle.tsx";
import { ReplyCount } from "../styles/ReplyStyle.tsx";
import mainApi from "../api/user/mainApi.ts";

function HomePage() {
    const [recentUser, setRecentUser] = useState<User[]>([]);
    const [recentPost, setRecentPost] = useState<Post[]>([]);
    const [recentNotice, setRecentNotice] = useState<Notice[]>([]);

    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                const result = await mainApi.getDashboard();

                setRecentUser(result.userList);
                setRecentPost(result.postList);
                setRecentNotice(result.noticeList ?? []);
            } catch (err) {
                console.log(err);
                alert("최근 정보를 불러오는데 실패했습니다.");
            } finally {
                setIsLoading(false);
            }
        };

        loadDashboardData().then();
    }, []);

    const getTimeAgo = (createdAt: Date | string) => {
        const diff = Date.now() - new Date(createdAt).getTime();

        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (minutes < 1) return "방금 전";
        if (minutes < 60) return `${minutes}분 전`;
        if (hours < 24) return `${hours}시간 전`;
        if (days < 30) return `${days}일 전`;

        return new Date(createdAt).toLocaleDateString("ko-KR");
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>배경 이미지도 넣어야 하는데...</PostTitle>
            </PostPageHeader>

            {isLoading ? (
                <Card>
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                </Card>
            ) : (
                <DashboardGrid>
                    <Card>
                        레이아웃을 어찌 가져갈꼬
                        <div style={{ minHeight: "300px" }} />
                    </Card>
                    <Card>
                        <PostPageHeader>
                            <h2 style={{ margin: 0, fontSize: "20px" }}>공지사항 (test) </h2>
                            <Button color={"primary"} variant={"text"} as={Link} to={"/notice"}>
                                전체 보기
                            </Button>
                        </PostPageHeader>

                        <BoardTable>
                            <thead>
                                <tr>
                                    <BoardTh>제목</BoardTh>
                                    <BoardTh $width={"30%"}>작성일</BoardTh>
                                </tr>
                            </thead>
                            <tbody>
                                {recentNotice.length === 0 ? (
                                    <tr>
                                        <BoardTd
                                            colSpan={4}
                                            style={{
                                                textAlign: "center",
                                                padding: "40px",
                                            }}>
                                            최근 등록된 공지사항이 없습니다.
                                        </BoardTd>
                                    </tr>
                                ) : (
                                    recentNotice.map(notice => (
                                        <tr key={notice.id}>
                                            <BoardTd>
                                                <PostTitleLink to={`/notice/${notice.id}`}>
                                                    {notice.title}
                                                </PostTitleLink>
                                            </BoardTd>
                                            <BoardTd>
                                                {new Date(notice.createdAt).toLocaleString(
                                                    "ko-KR",
                                                    {
                                                        year: "numeric",
                                                        month: "2-digit",
                                                        day: "2-digit",
                                                    },
                                                )}
                                            </BoardTd>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </BoardTable>
                    </Card>
                    <Card>
                        <PostPageHeader>
                            <h2 style={{ margin: 0, fontSize: "20px" }}>최근 등록 게시글</h2>
                        </PostPageHeader>

                        <BoardTable>
                            <thead>
                                <tr>
                                    <BoardTh $width={"18%"}>대주제</BoardTh>
                                    <BoardTh>제목</BoardTh>
                                    <BoardTh $width={"21%"}>작성일</BoardTh>
                                </tr>
                            </thead>
                            <tbody>
                                {recentPost.length === 0 ? (
                                    <tr>
                                        <BoardTd
                                            colSpan={5}
                                            style={{
                                                textAlign: "center",
                                                padding: "40px",
                                            }}>
                                            최근 등록된 게시글이 없습니다.
                                        </BoardTd>
                                    </tr>
                                ) : (
                                    recentPost.map(post => (
                                        <tr key={post.id}>
                                            <BoardTd>{post.category?.name ?? "미분류"}</BoardTd>
                                            <BoardTd>
                                                <PostTitleLink to={`/post/${post.id}`}>
                                                    {post.title} &nbsp;&nbsp;
                                                    {post._count && (
                                                        <span style={{ whiteSpace: "nowrap"}}>
                                                            <ReplyCount>
                                                                {post._count.replies} 댓글 ·
                                                            </ReplyCount>
                                                            <VoteCount>
                                                                {post._count.votes} 투표
                                                            </VoteCount>
                                                        </span>
                                                    )}
                                                </PostTitleLink>
                                            </BoardTd>
                                            <BoardTd>{getTimeAgo(post.createdAt)}</BoardTd>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </BoardTable>
                    </Card>
                    <Card>
                        <PostPageHeader>
                            <h2 style={{ margin: 0, fontSize: "20px" }}>
                                여기도 무엇을 넣으면 좋을꼬
                            </h2>
                            <Button color={"primary"} variant={"text"} as={Link} to={"/admin/user"}>
                                전체 보기
                            </Button>
                        </PostPageHeader>

                        <BoardTable>
                            <thead>
                                <tr>
                                    <BoardTh $width={"18%"}>아이디</BoardTh>
                                    <BoardTh>닉네임</BoardTh>
                                    <BoardTh $width={"19%"}>권한</BoardTh>
                                    <BoardTh $width={"19%"}>상태</BoardTh>
                                </tr>
                            </thead>
                            <tbody>
                                {recentUser.length === 0 ? (
                                    <tr>
                                        <BoardTd
                                            colSpan={6}
                                            style={{
                                                textAlign: "center",
                                                padding: "40px",
                                            }}>
                                            최근 가입한 사용자가 없습니다.
                                        </BoardTd>
                                    </tr>
                                ) : (
                                    recentUser.map(user => (
                                        <tr key={user.id}>
                                            <BoardTd>{user.username}</BoardTd>
                                            <BoardTd>{user.nickName}</BoardTd>
                                            <BoardTd>
                                                <Badge
                                                    color={
                                                        user.role === RoleType.ADMIN
                                                            ? "error"
                                                            : "primary"
                                                    }>
                                                    {user.role === RoleType.ADMIN
                                                        ? "관리자"
                                                        : "일반"}
                                                </Badge>
                                            </BoardTd>
                                            <BoardTd>
                                                <Badge
                                                    color={user.deletedAt ? "default" : "success"}>
                                                    {user.deletedAt ? "탈퇴" : "정상"}
                                                </Badge>
                                            </BoardTd>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </BoardTable>
                    </Card>
                </DashboardGrid>
            )}
        </PostContainer>
    );
}

export default HomePage;
