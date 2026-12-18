import { Link, useParams, useSearchParams } from "react-router";
import Button from "../../components/common/button/Button.tsx";
import {
    BoardTable,
    BoardTd,
    BoardTh,
    BoardWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
    PostTitleLink,
    VoteCount,
} from "../../styles/PostStyle.tsx";
import type { Post } from "../../types/post.type.ts";
import { useEffect, useState } from "react";
import postApi from "../../api/user/postApi.ts";
import Pagination from "../../components/common/pagination/Pagination.tsx";
import { ReplyCount } from "../../styles/ReplyStyle.tsx";

function PostListPage() {
    // /category/:id
    const { id: categoryId } = useParams<{ id: string }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    // axios를 가지고 요청을 해서 목록을 받아와서 화면에 띄워야 됨
    const [list, setList] = useState<Post[]>([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const loadList = async () => {
            try {
                const result = await postApi.fetchPostList(Number(categoryId), page, SIZE);
                setList(result.list);
                setTotal(result.total);
            } catch (err) {
                console.error(err);
                alert("게시글을 불러오는 중 오류가 발생되었습니다.");
            }
        };

        window.scrollTo({ top: 0, behavior: "smooth" });
        loadList().then();
    }, [categoryId, page]);

    const onPageChange = (page: number) => {
        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    게시판 <small>총 {total}개의 글</small>
                </PostTitle>
                <Button
                    color={"primary"}
                    variant={"contained"}
                    as={Link}
                    to={`/post/create/${categoryId}`}>
                    글쓰기
                </Button>
            </PostPageHeader>

            <BoardWrapper>
                <BoardTable>
                    <thead>
                        <tr>
                            <BoardTh $width={"10%"}>번호</BoardTh>
                            <BoardTh>제목</BoardTh>
                            <BoardTh $width={"15%"}>작성자</BoardTh>
                            <BoardTh $width={"15%"}>작성일</BoardTh>
                            <BoardTh $width={"10%"}>조회수</BoardTh>
                        </tr>
                    </thead>
                    <tbody>
                        {list.length === 0 && (
                            <tr>
                                <BoardTd colSpan={5}>아직 작성된 게시글이 없습니다.</BoardTd>
                            </tr>
                        )}
                        {list.map(item => (
                            <tr key={item.id}>
                                <BoardTd>{item.id}</BoardTd>
                                <BoardTd className={"title-cell"}>
                                    <PostTitleLink to={`/post/${item.id}`}>
                                        {item.title}{" "}
                                        {item._count && (
                                            <>
                                                <ReplyCount>{item._count.replies} 댓글 ·</ReplyCount>
                                                <VoteCount>{item._count.votes} 투표</VoteCount>
                                            </>
                                        )}
                                    </PostTitleLink>
                                </BoardTd>
                                <BoardTd>{item.user && item.user.nickName}</BoardTd>
                                <BoardTd>
                                    {/*
                                        Date 클래스의 메서드 중 toLocaleString()
                                        .toLocaleString(해당지역, 옵션객체)
                                    */}
                                    {new Date(item.createdAt).toLocaleString("ko-KR", {
                                        year: "numeric",
                                        month: "2-digit",
                                        day: "2-digit",
                                        hour: "numeric",
                                        minute: "numeric",
                                    })}
                                </BoardTd>
                                <BoardTd>{item.views}</BoardTd>
                            </tr>
                        ))}
                    </tbody>
                </BoardTable>
            </BoardWrapper>

            <Pagination
                currentPage={page}
                totalPage={Math.ceil(total / SIZE)}
                onPageChange={onPageChange}
            />
        </PostContainer>
    );
}

export default PostListPage;
