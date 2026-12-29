import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import noticeApi from "../../api/user/notice.Api.ts";
import type { Notice } from "../../types/notice.type.ts";
import {
    BoardTable,
    BoardTd,
    BoardTh,
    BoardWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
    PostTitleLink,
} from "../../styles/PostStyle.tsx";
import Pagination from "../../components/common/pagination/Pagination.tsx";
function NoticeListPage() {
    // const location = useLocation(); // 위치(URL)을 꺼내올 수 있도록 하는 함수(state)
    // const isAdmin = location.pathname === "admin/notice"
    // = location.pathname.startsWith("/admin/notice") // 무엇으로 시작하는가("")
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    const [list, setList] = useState<Notice[]>([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const loadNoticeList = async () => {
            try {
                const result = await noticeApi.getNotice(page, SIZE);
                setList(result.list);
                setTotal(result.total);
            } catch (err) {
                console.error(err);
                alert("공지사항을 불러오는 중 오류가 발생되었습니다.");
            }
        };

        window.scrollTo({ top: 0, behavior: "smooth" });
        loadNoticeList().then();
    }, [page]);

    const onPageChange = (page: number) => {
        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    공지사항 <small>총 {total}개의 공지사항</small>
                </PostTitle>
                {/* 조건을 걸어서 /admin/notice 주소로 들어왔을 땐 글쓰기 버튼을 출력한다 */}
                {/* 다른 경로에 같은 페이지를 출력할 경우에 사용 가능 */}
                {/*{location.pathname === "/admin/notice" && (*/}
                {/*    <Button*/}
                {/*        color={"primary"}*/}
                {/*        variant={"contained"}*/}
                {/*        as={Link}*/}
                {/*        to={"/admin/notice/create"}>*/}
                {/*        공지사항 추가*/}
                {/*    </Button>*/}
                {/*)}*/}
            </PostPageHeader>

            <BoardWrapper>
                <BoardTable>
                    <thead>
                        <tr>
                            <BoardTh $width={"10%"}>번호</BoardTh>
                            <BoardTh>제목</BoardTh>
                            <BoardTh $width={"15%"}>작성일</BoardTh>
                            <BoardTh $width={"10%"}>조회수</BoardTh>
                        </tr>
                    </thead>
                    <tbody>
                        {list.length === 0 && (
                            <tr>
                                <BoardTd colSpan={5}>현재 등록된 공지사항이 없습니다.</BoardTd>
                            </tr>
                        )}
                        {list.map(item => (
                            <tr key={item.id}>
                                <BoardTd>{item.id}</BoardTd>
                                <BoardTd className={"title-cell"}>
                                    <PostTitleLink to={`/notice/${item.id}`}>
                                        {item.title}{" "}
                                    </PostTitleLink>
                                </BoardTd>
                                <BoardTd>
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

export default NoticeListPage;
