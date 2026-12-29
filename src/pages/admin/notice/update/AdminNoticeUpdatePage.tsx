import { useNavigate, useParams } from "react-router";
import { useCallback, useEffect } from "react";
import noticeApi from "../../../../api/user/notice.Api.ts";
import {
    FormDivider,
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../../../../styles/PostStyle.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.ts";
import Button from "../../../../components/common/button/Button.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../../components/common/textarea/TextareaGroup.tsx";
import { useForm } from "react-hook-form";
import { type NoticeInputType, noticeSchema } from "../../../../schemas/notice/noticeSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import AdminNoticeApi from "../../../../api/admin/adminNoticeApi.ts";

function AdminNoticeUpdatePage() {
    const { id } = useParams<string>();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        setValues,
        formState: { errors, isSubmitting },
    } = useForm<NoticeInputType>({
        resolver: zodResolver(noticeSchema),
        mode: "onBlur",
    });

    const loadNotice = useCallback(async () => {
        const parseId = Number(id);
        if (isNaN(parseId)) return;

        try {
            const result = await noticeApi.getNoticeById(parseId);
            setValues({
                title: result.title,
                content: result.content,
            });
        } catch (err) {
            console.log(err);
            alert("공지사항을 불러오는데 실패했습니다.");
        }
    }, [id]);

    useEffect(() => {
        loadNotice().then();
    }, [loadNotice]);

    const onSubmit = async (input: NoticeInputType) => {
        try {
            const result = await AdminNoticeApi.updateNotice(Number(id), input);

            alert("공지사항 수정이 완료되었습니다.")
            navigate(`/admin/notice/${result.id}`);

        } catch (err) {
            console.log(err);
            alert("공지사항 수정이 실패하였습니다.");
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>대난투 공지사항 수정</PostTitle>
            </PostPageHeader>
            <FormWrapper
                onSubmit={handleSubmit(onSubmit, errors => console.log("검증 실패:", errors))}>
                <InputGroup
                    label={"공지사항 제목"}
                    id={"title"}
                    placeholder={"예시) n월 n일 부 새로이 적용될 규정입니다."}
                    errorMessage={errors.title?.message}
                    registerObj={register("title")}
                />
                <TextareaGroup
                    label={"세부 사항 (본문)"}
                    id={"content"}
                    placeholder={"토론간 타인을 비난할 경우, 차단의 조치가 내려질 수 있습니다."}
                    errorMessage={errors.content?.message}
                    registerObj={register("content")}
                />
                <FormDivider />

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"warning"}
                        variant={"contained"}
                        type={"button"}
                        onClick={() => {
                            navigate(-1);
                        }}>
                        취소
                    </Button>
                    <Button
                        color={"success"}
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

export default AdminNoticeUpdatePage;
