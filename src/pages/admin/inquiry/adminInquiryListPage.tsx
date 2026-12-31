import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import type { InquiryType } from "../../../types/inquiry.type.ts";
import adminInquiryApi from "../../../api/admin/adminInquiryApi.ts";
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
import Pagination from "../../../components/common/pagination/Pagination.tsx";
function AdminInquiryListPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    const [list, setList] = useState<InquiryType[]>([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const loadInquiry = async () => {
            try {
                const result = await adminInquiryApi.getInquiryList(page, SIZE);
                setList(result.list);
                setTotal(result.total);
            } catch (err) {
                console.error(err);
                alert("게시글을 불러오는 중 오류가 발생되었습니다.");
            }
        };

        window.scrollTo({ top: 0, behavior: "smooth" });
        loadInquiry().then();
    }, [page]);

    const onPageChange = (page: number) => {
        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    1:1 문의 <small>총 {total}개의 글</small>
                </PostTitle>
            </PostPageHeader>

            <BoardWrapper>
                <BoardTable>
                    <thead>
                        <tr>
                            <BoardTh $width={"10%"}>번호</BoardTh>
                            <BoardTh>제목</BoardTh>
                            <BoardTh $width={"15%"}>작성자</BoardTh>
                            <BoardTh $width={"15%"}>작성일</BoardTh>
                            <BoardTh $width={"10%"}>답변</BoardTh>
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
                                    <PostTitleLink to={`/admin/inquiry/${item.id}`}>
                                        {item.title}
                                    </PostTitleLink>
                                </BoardTd>
                                <BoardTd>{item.user && item.user.nickName}</BoardTd>
                                <BoardTd>
                                    {new Date(item.createdAt).toLocaleString("ko-KR", {
                                        year: "numeric",
                                        month: "2-digit",
                                        day: "2-digit",
                                        hour: "numeric",
                                        minute: "numeric",
                                    })}
                                </BoardTd>
                                <BoardTd $text={item.answer ? "success" : "disabled"}>
                                    {item.answer ? "답변 완료" : "미답변"}
                                </BoardTd>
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

export default AdminInquiryListPage;
