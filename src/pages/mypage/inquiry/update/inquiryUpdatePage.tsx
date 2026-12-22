import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type InquiryInputType, inquirySchema } from "../../../../schemas/inquiry/InquirySchema.ts";
import { useEffect } from "react";
import inquiryApi from "../../../../api/user/inquiryApi.ts";
import {
    FormDivider,
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../../../../styles/PostStyle.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../../components/common/textarea/TextareaGroup.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.ts";
import Button from "../../../../components/common/button/Button.tsx";

function InquiryUpdatePage() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const {
        register,
        handleSubmit,
        setValues,
        getValues,      // react-hook-form 에 있는 state 값을 꺼내오는 메서드
        formState: { errors, isSubmitting },
    } = useForm<InquiryInputType>({
        resolver: zodResolver(inquirySchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadInquiry = async () => {
            const parseId = Number(id);
            if (isNaN(parseId)) return;

            try {
                const result = await inquiryApi.getInquiry(Number(parseId));

                if (result.answer) {
                    alert("수정할 수 없는 문의 글입니다.");
                    navigate(`/mypage/inquiry/${parseId}`)
                }
                setValues({
                    title: result.title,
                    content: result.content,
                });
            } catch (err) {
                console.log(err);
                alert("문의 글을 불러오는데 실패했습니다.");
            }
        };

        loadInquiry().then();
    }, [id]);

    const onSubmit = async (input: InquiryInputType) => {
        try {
            await inquiryApi.updateInquiry(Number(id), input);
            navigate(`/mypage/inquiry/${id}`);
        } catch (err) {
            console.log(err);
            alert("문의 글 수정이 실패되었습니다.");
        }
    };

    if(!getValues("title")) return;

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>1:1 문의 글 수정</PostTitle>
            </PostPageHeader>
            <FormWrapper
                onSubmit={handleSubmit(onSubmit, errors => console.log("검증 실패:", errors))}>
                <InputGroup
                    label={"문의 제목"}
                    id={"title"}
                    placeholder={"문의 사항의 제목을 입력해주세요."}
                    errorMessage={errors.title?.message}
                    registerObj={register("title")}
                />
                <TextareaGroup
                    label={"문의 내용"}
                    id={"content"}
                    placeholder={"발생된 문제점에 대해 자세히 입력해주세요."}
                    errorMessage={errors.content?.message}
                    registerObj={register("content")}
                />
                <FormDivider />
                <AdminButtonGroup>
                    <Button
                        color={"primary"}
                        variant={"text"}
                        onClick={() => {
                            navigate(-1);
                        }}>
                        취소
                    </Button>
                    <Button
                        color={"primary"}
                        variant={"contained"}
                        type={"submit"}
                        disabled={isSubmitting}>
                        등록
                    </Button>
                </AdminButtonGroup>
            </FormWrapper>
        </PostContainer>
    );
}

export default InquiryUpdatePage;