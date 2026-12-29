import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormDivider, FormWrapper, PostContainer, PostPageHeader, PostTitle,} from "../../../../styles/PostStyle.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../../components/common/textarea/TextareaGroup.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.ts";
import Button from "../../../../components/common/button/Button.tsx";
import { type NoticeInputType, noticeSchema } from "../../../../schemas/notice/noticeSchema.ts";
import AdminNoticeApi from "../../../../api/admin/adminNoticeApi.ts";

function AdminNoticeCreatePage() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        // setValue,
        formState: { errors, isSubmitting },
    } = useForm<NoticeInputType>({
        resolver: zodResolver(noticeSchema),
        mode: "onBlur",
    });

    // useEffect(() => {
    //     if (categoryId) {
    //         setValue("categoryId", Number(categoryId));
    //     }
    // }, [categoryId]);

    const onSubmit = async (input: NoticeInputType) => {
        try {
            const result = await AdminNoticeApi.createNotice(input);

            navigate(`/admin/notice/${result.id}`);
        } catch (err) {
            console.log(err);
            alert("게시글 등록에 실패하였습니다.");
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    대난투 공지사항 등록 <small>새로운 공지사항 작성하기</small>
                </PostTitle>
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
                    placeholder={
                        "토론간 타인을 비난할 경우, 차단의 조치가 내려질 수 있습니다."
                    }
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

export default AdminNoticeCreatePage;