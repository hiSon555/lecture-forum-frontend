import { useNavigate, useParams } from "react-router";
import { useCallback, useEffect, useState } from "react";
import type { Notice } from "../../../../types/notice.type.ts";
import noticeApi from "../../../../api/user/notice.Api.ts";
import {
    DetailContent,
    DetailHeader,
    DetailWrapper,
    PostContainer,
    PostInfo,
    PostTitle,
} from "../../../../styles/PostStyle.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.ts";
import Button from "../../../../components/common/button/Button.tsx";
import adminNoticeApi from "../../../../api/admin/adminNoticeApi.ts";

function AdminNoticeDetailPage() {
    const { id } = useParams<string>();
    const navigate = useNavigate();

    const [notice, setNotice] = useState<Notice | null>(null);

    const loadNotice = useCallback(async () => {
        const parseId = Number(id);
        if (isNaN(parseId)) return;

        try {
            const result = await noticeApi.getNoticeById(parseId);
            setNotice(result);
        } catch (err) {
            console.log(err);
            alert("공지사항을 불러오는데 실패했습니다.");
        }
    }, [id]);

    useEffect(() => {
        loadNotice().then();
    }, [loadNotice]);

    const handleDelete = async (id: number) => {
        if (!confirm("정말 이 공지사항을 삭제 하시겠습니까?")) {
            return;
        }
        try {
            await adminNoticeApi.deleteNotice(Number(id));
            alert("공지사항이 성공적으로 삭제되었습니다.");

            loadNotice().then();
        } catch (err) {
            console.log(err);
            alert("공지사항 삭제가 정상적으로 이루어지지 않았습니다.");
        }
    };

    if (!notice) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{notice.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                {new Date(notice.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                        </div>
                        <div className={"right-info"}>
                            <span>조회수 : {notice.views}</span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{notice.content}</DetailContent>

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/admin/notice`)}>
                        목록으로
                    </Button>
                    <Button
                        color={"warning"}
                        variant={"contained"}
                        onClick={() => navigate(`/admin/notice/${id}/update`)}>
                        수정
                    </Button>
                    <Button color={"error"} variant={"contained"} onClick={() => handleDelete(Number(id))}
                    >
                        삭제
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}

export default AdminNoticeDetailPage;
