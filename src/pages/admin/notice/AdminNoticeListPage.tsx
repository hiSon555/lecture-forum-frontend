import { Link, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import type { Notice } from "../../../types/notice.type.ts";
import noticeApi from "../../../api/user/notice.Api.ts";
import { PostTitleLink } from "../../../styles/PostStyle.tsx";
import Button from "../../../components/common/button/Button.tsx";
import Pagination from "../../../components/common/pagination/Pagination.tsx";
import adminNoticeApi from "../../../api/admin/adminNoticeApi.ts";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminLoadingText,
    AdminPageHeader,
    AdminTable,
    AdminTd,
    AdminTh,
    AdminTitle,
} from "../../../styles/AdminStyles.ts";
import Card from "../../../components/common/card/Card.tsx";
import { FiEdit, FiTrash } from "react-icons/fi";

function AdminNoticeListPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const SIZE = 20;

    const [list, setList] = useState<Notice[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);

    const loadNoticeList = async () => {
        try {
            const result = await noticeApi.getNotice(page, SIZE);
            setList(result.list);
            setTotal(result.total);
        } catch (err) {
            console.error(err);
            alert("공지사항을 불러오는 중 오류가 발생되었습니다.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const loadNoticeList = async () => {
            try {
                const result = await noticeApi.getNotice(page, SIZE);
                setList(result.list);
                setTotal(result.total);
            } catch (err) {
                console.error(err);
                alert("공지사항을 불러오는 중 오류가 발생되었습니다.");
            } finally {
                setLoading(false);
            }
        };

        window.scrollTo({ top: 0, behavior: "smooth" });
        loadNoticeList().then();
    }, [page]);

    const onPageChange = (page: number) => {
        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("정말 이 공지사항을 삭제 하시겠습니까?")) {
            return;
        }

        try {
            await adminNoticeApi.deleteNotice(Number(id));
            alert("공지사항이 성공적으로 삭제되었습니다.");

            // 화면 갱신을 해주기 위한 방법이 AdminCategoryListPage에 있는 것처럼 두 가지 방법이 있음
            // 이번엔 갱신을 위해 BE에게 다시 목록을 요청하고 그려줄 것
            loadNoticeList().then();
        } catch (err) {
            console.log(err);
            alert("공지사항 삭제가 정상적으로 이루어지지 않았습니다.");
        }
    };

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>
                    공지사항 관리
                </AdminTitle>
                <Button
                    color={"primary"}
                    variant={"contained"}
                    as={Link}
                    to={"/admin/notice/create"}>
                    + 공지사항 추가
                </Button>
            </AdminPageHeader>

            <Card>
                {loading ? (
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                ) : (
                    <AdminTable>
                        <thead>
                            <tr>
                                <AdminTh $width={"10%"}>번호</AdminTh>
                                <AdminTh>제목</AdminTh>
                                <AdminTh $width={"15%"}>작성일</AdminTh>
                                <AdminTh $width={"10%"}>조회수</AdminTh>
                                <AdminTh $width={"10%"}>관리</AdminTh>
                            </tr>
                        </thead>
                        <tbody>
                            {list.length === 0 && (
                                <tr>d<AdminTh colSpan={5}>현재 등록된 공지사항이 없습니다.</AdminTh>
                                </tr>
                            )}
                            {list.map(item => (
                                <tr key={item.id}>
                                    <AdminTd>{item.id}</AdminTd>
                                    <AdminTd>
                                        <PostTitleLink to={`/admin/notice/${item.id}`}>
                                            {item.title}{" "}
                                        </PostTitleLink>
                                    </AdminTd>
                                    <AdminTd>
                                        {new Date(item.createdAt).toLocaleString("ko-KR", {
                                            year: "numeric",
                                            month: "2-digit",
                                            day: "2-digit",
                                            hour: "numeric",
                                            minute: "numeric",
                                        })}
                                    </AdminTd>
                                    <AdminTd>{item.views}</AdminTd>
                                    <AdminTd>
                                        <AdminButtonGroup>
                                            <Button
                                                color={"primary"}
                                                variant={"icon"}
                                                as={Link}
                                                to={`/admin/notice/${item.id}`}>
                                                <FiEdit size={18} />
                                            </Button>
                                            {!item.deletedAt && (
                                                <Button
                                                    color={"error"}
                                                    variant={"icon"}
                                                    onClick={() => {
                                                        handleDelete(item.id);
                                                    }}>
                                                    <FiTrash size={18} />
                                                </Button>
                                            )}
                                        </AdminButtonGroup>
                                    </AdminTd>
                                </tr>
                            ))}
                        </tbody>
                    </AdminTable>
                )}
            </Card>
            <Pagination
                currentPage={page}
                totalPage={Math.ceil(total / SIZE)}
                onPageChange={onPageChange}
            />
        </AdminContainer>
    );
}

export default AdminNoticeListPage;
