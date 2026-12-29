import { useForm } from "react-hook-form";
import {
    type InquiryAnswerInputType,
    inquiryAnswerSchema,
} from "../../schemas/inquiry/InquiryAnswerSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminButtonGroup, AdminForm } from "../../styles/AdminStyles.ts";
import TextareaGroup from "../common/textarea/TextareaGroup.tsx";
import type { InquiryType } from "../../types/inquiry.type.ts";
import adminInquiryApi from "../../api/admin/adminInquiryApi.ts";
import Button from "../common/button/Button.tsx";
import { type Dispatch, type SetStateAction, useEffect } from "react";

type Props = {
    inquiry: InquiryType;
    loadInquiry: () => Promise<void>;
    isEdit: boolean;
    setIsEdit: Dispatch<SetStateAction<boolean>>;
};

function AdminInquiryAnswerForm({ inquiry, loadInquiry, isEdit, setIsEdit }: Props) {
    // 답변을 입력받아서 BE에게 저장 요청을 하는 컴포넌트

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<InquiryAnswerInputType>({
        resolver: zodResolver(inquiryAnswerSchema),
        mode: "onBlur",
    });

    const onSubmit = async (input: InquiryAnswerInputType) => {
        try {
            await adminInquiryApi.inquiryAnswer(inquiry.id, input);
            await loadInquiry();
            setIsEdit(false);
        } catch (err) {
            alert("답변을 등록하는데 실패했습니다.");
            console.log(err);
        }
    };

    useEffect(() => {
        if (isEdit && inquiry.answer) {
            setValue("answer", inquiry.answer);
        }
    }, [isEdit]);

    return (
        <AdminForm onSubmit={handleSubmit(onSubmit)}>
            <TextareaGroup
                id={"answer"}
                label={"관리자 답변 작성"}
                placeholder={"사용자에게 전달할 답변을 상세히 작성해주세요."}
                errorMessage={errors.answer?.message}
                registerObj={register("answer")}
            />
            <AdminButtonGroup $align={"right"}>
                {isEdit && (
                    <Button color={"warning"} variant={"contained"} onClick={() => setIsEdit(false)}>수정 취소</Button>
                )}
                <Button
                    color={"success"}
                    variant={"contained"}
                    type={"submit"}
                    disabled={isSubmitting}>
                    답변 등록
                </Button>
            </AdminButtonGroup>
        </AdminForm>
    );
}

export default AdminInquiryAnswerForm;
