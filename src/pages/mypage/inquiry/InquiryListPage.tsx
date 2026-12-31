import { Link, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import type { InquiryType } from "../../../types/inquiry.type.ts";
import {
    BoardTable,
    BoardTd,
    BoardTh,
    BoardWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
    PostTitleLink,
} from "../../../styles/PostStyle.tsx";
import Button from "../../../components/common/button/Button.tsx";
import Pagination from "../../../components/common/pagination/Pagination.tsx";
import inquiryApi from "../../../api/user/inquiryApi.ts";

function InquiryListPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    const [list, setList] = useState<InquiryType[]>([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const loadList = async () => {
            try {
                const result = await inquiryApi.getInquiryList(page, SIZE);
                setList(result.list);
                setTotal(result.total);
            } catch (err) {
                console.error(err);
                alert("1:1 문의 중 오류가 발생되었습니다.");
            }
        };

        window.scrollTo({ top: 0, behavior: "smooth" });
        loadList().then();
    }, [page]);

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
                    to={`/mypage/inquiry/create`}>
                    글쓰기
                </Button>
            </PostPageHeader>

            <BoardWrapper>
                <BoardTable>
                    <thead>
                        <tr>
                            <BoardTh $width={"10%"}>번호</BoardTh>
                            <BoardTh>제목</BoardTh>
                            <BoardTh $width={"20%"}>작성일</BoardTh>
                            <BoardTh $width={"15%"}>답변유무</BoardTh>
                        </tr>
                    </thead>
                    <tbody>
                        {list.length === 0 && (
                            <tr>
                                <BoardTd colSpan={4}>작성된 문의가 없습니다.</BoardTd>
                            </tr>
                        )}
                        {list.map(item => (
                            <tr key={item.id}>
                                <BoardTd>{item.id}</BoardTd>
                                <BoardTd className={"title-cell"}>
                                    <PostTitleLink to={`/mypage/inquiry/${item.id}`}>
                                        {item.title}
                                    </PostTitleLink>
                                </BoardTd>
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
                                <BoardTd $text={item.answer ? "success" : "disabled"}>{item.answer ? "답변완료" : "미답변"}</BoardTd>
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

export default InquiryListPage;
