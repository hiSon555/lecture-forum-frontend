import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import {
    type UpdatePostInputType,
    updatePostSchema,
} from "../../../schemas/post/updatePostSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import postApi from "../../../api/user/postApi.ts";
import {
    FormDivider,
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
    VoteSectionDescription,
    VoteSectionTitle,
} from "../../../styles/PostStyle.tsx";
import InputGroup from "../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../components/common/textarea/TextareaGroup.tsx";
import { GiCrossedSwords } from "react-icons/gi";
import { AdminButtonGroup } from "../../../styles/AdminStyles.ts";
import Button from "../../../components/common/button/Button.tsx";

function PostUpdatePage() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    // useState를 쓸 거야 -> 값을 받아와야 된다는 생각을 했을 텐데,
    // "수정" 페이지라 react-hook-form을 쓸 거니까 state가 필요없음
    const {
        register,
        handleSubmit,
        setValues,
        formState: { errors, isSubmitting },
    } = useForm<UpdatePostInputType>({
        resolver: zodResolver(updatePostSchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadPost = async () => {
            const parseId = Number(id);
            if (isNaN(parseId)) return;

            try {
                const result = await postApi.fetchPostById(Number(parseId));
                setValues({
                    title: result.post.title,
                    content: result.post.content,
                });
            } catch (err) {
                console.log(err);
                alert("게시글을 불러오는데 실패했습니다.");
            }
        };

        loadPost().then();
    }, [id]);

    const onSubmit = async (input: UpdatePostInputType) => {
        try {
            await postApi.updatePost(Number(id), input);
            navigate(`/post/${id}`);
        } catch (err) {
            console.log(err);
            alert("글 수정이 실패되었습니다.");
        }
    }

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>대난투 수정</PostTitle>
            </PostPageHeader>
            <FormWrapper
                onSubmit={handleSubmit(onSubmit, errors => console.log("검증 실패:", errors))}>
                <InputGroup
                    label={"토론 제목"}
                    id={"title"}
                    placeholder={"예시) 짜장 vs 짬뽕"}
                    errorMessage={errors.title?.message}
                    registerObj={register("title")}
                />
                <TextareaGroup
                    label={"주제 발제 (본문)"}
                    id={"content"}
                    placeholder={
                        "자신의 의견을 지지해줄 근거와 함께 토론 주제를 상세히 작성해주세요."
                    }
                    errorMessage={errors.content?.message}
                    registerObj={register("content")}
                />
                <FormDivider />

                <VoteSectionTitle>
                    <GiCrossedSwords size={18} />
                    투표 설정 <small>(선택사항)</small>
                </VoteSectionTitle>
                <VoteSectionDescription>
                    항목을 입력하면 상세 페이지에 실시간 투표 선택지가 생성됩니다.
                </VoteSectionDescription>

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"primary"}
                        variant={"text"}
                        type={"button"}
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

export default PostUpdatePage;
