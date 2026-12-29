import { AnswerBox, AnswerHeader } from "../../styles/InquiryStyle.tsx";
import { DetailContent } from "../../styles/PostStyle.tsx";
import type { InquiryType } from "../../types/inquiry.type.ts";
import { AdminButtonGroup } from "../../styles/AdminStyles.ts";
import Button from "../common/button/Button.tsx";
import adminInquiryApi from "../../api/admin/adminInquiryApi.ts";

type Props = {
    inquiry: InquiryType;
    loadInquiry: () => Promise<void>;
    setIsEdit: (value: boolean | ((prevState: boolean) => boolean)) => void;
    // const setIsEdit: React. "Dispatch"<React.SetStateAction<boolean>>
    // type React.Dispatch<A> = "(value: A) => void"
    // (value: <React."SetStateAction<boolean>">) => void
    // type SetStateAction<S> = "S | ((prevState: S) => S)"
    // (value: "S | ((prevState: S) => S)" => void
    // { abc: setIsEdit }: (value: boolean | ((prevState: boolean) => boolean) => void
};

function AdminInquiryAnswerBox({ inquiry, loadInquiry, setIsEdit }: Props) {
    const handleDeleteAnswer = async () => {
        if (!confirm("정말로 삭제하시겠습니까?")) return;

        try {
            await adminInquiryApi.deleteInquiryAnswer(inquiry.id);
            await loadInquiry();
            alert("답변이 삭제되었습니다.")
        } catch (err) {
            console.log(err);
            alert("답변 삭제 시 오류가 발생되었습니다.");
        }
    };

    return (
        <>
            <AnswerBox>
                <AnswerHeader>
                    <span className={"admin-label"}>관리자 답변</span>
                    <span className={"answer-date"}>
                        {inquiry.answeredAt && new Date(inquiry.answeredAt).toLocaleString()}
                    </span>
                </AnswerHeader>
                <DetailContent className={"answer-content"}>{inquiry.answer}</DetailContent>

                <AdminButtonGroup $align={"right"}>
                    <Button color={"warning"} variant={"contained"} onClick={() => setIsEdit(true)}>
                        답변 수정
                    </Button>
                    <Button color={"error"} variant={"contained"} onClick={handleDeleteAnswer}>
                        답변 삭제
                    </Button>
                </AdminButtonGroup>
            </AnswerBox>
        </>
    );
}

export default AdminInquiryAnswerBox;
