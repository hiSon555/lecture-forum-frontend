import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Inquiry } from "../../../../types/inquiry.ts";
import adminInquiryApi from "../../../../api/admin/adminInquiryApi.ts";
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
import AdminInquiryAnswerBox from "../../../../components/inquiry/AdminInquiryAnswerBox.tsx";
import AdminInquiryAnswerForm from "../../../../components/inquiry/AdminInquiryAnswerForm.tsx";

function AdminInquiryDetailPage() {
    const { inquiryId } = useParams<{ inquiryId: string }>();
    const navigate = useNavigate();

    const [inquiry, setInquiry] = useState<Inquiry | null>(null);
    const [isEdit, setIsEdit] = useState(false);

    const loadInquiry = async () => {
        const parseId = Number(inquiryId);
        if (isNaN(parseId)) return;

        try {
            const result = await adminInquiryApi.getInquiry(parseId);
            setInquiry(result);
        } catch (err) {
            console.log(err);
            alert("1:1 문의 글을 불러오는데 실패했습니다.");
        }
    };

    useEffect(() => {
        loadInquiry().then();
    }, [inquiryId]);

    if (!inquiry) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{inquiry.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                {new Date(inquiry.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                            <span>
                                <b>{inquiry.user && inquiry.user.nickName}</b>
                            </span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{inquiry.content}</DetailContent>

                {inquiry.answer && !isEdit ? (
                    <AdminInquiryAnswerBox
                        inquiry={inquiry}
                        loadInquiry={loadInquiry}
                        setIsEdit={setIsEdit}
                    />
                ) : (
                    <AdminInquiryAnswerForm
                        inquiry={inquiry}
                        loadInquiry={loadInquiry}
                        isEdit={isEdit}
                        setIsEdit={setIsEdit}
                    />
                )}

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/admin/inquiry`)}>
                        목록으로
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}
export default AdminInquiryDetailPage;
