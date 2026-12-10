import { useForm } from "react-hook-form";
import {
    type CreatePostInputType,
    createPostSchema,
} from "../../../schemas/post/createPostSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import {
    FormDivider,
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
    VoteFieldsFlex,
    VoteSectionDescription,
    VoteSectionTitle,
} from "../../../styles/PostStyle.tsx";
import InputGroup from "../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../components/common/textarea/TextareaGroup.tsx";
import { GiCrossedSwords } from "react-icons/gi";
import { AdminButtonGroup } from "../../../styles/AdminStyles.ts";
import Button from "../../../components/common/button/Button.tsx";
import postApi from "../../../api/user/postApi.ts";

function PostCreatePage() {
    console.log("PostCreatePage 렌더링");
    // 이 게시판을 통해 사용자가 글을 남기면 자동으로 '경제(id:1)'라는 카테고리에 등록된 게시글이 되어야 함
    const { categoryId } = useParams<{ categoryId: string }>();
    // 주소에 존재하는 categoryId의 값을 꺼내오는 타이밍이 존재
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<CreatePostInputType>({
        resolver: zodResolver(createPostSchema),
        mode: "onBlur",
    });

    // 초기렌더링이 끝난 후에 가져온 categoryId 값을 react-hook-form에게 넣어주도록 함
    useEffect(() => {
        if (categoryId) {
            setValue("categoryId", Number(categoryId));
        }
    }, [categoryId]);

    const onSubmit = async (input: CreatePostInputType) => {
        try {
            await postApi.createPost(input);
            // 1. 사용자를 게시글 목록으로 이동
            // 2. 이렇게 등록된 글의 상세 페이지로 이동시키거나
            navigate(`/category/${categoryId}`);
        } catch (err) {
            console.log(err);
            alert("게시글 등록에 실패하였습니다.");
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    대난투 등록 <small>새로운 토론 주제 던지기</small>
                </PostTitle>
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
                <VoteFieldsFlex>
                    <InputGroup
                        label={"1번 선택지 항목"}
                        id={"option1Text"}
                        placeholder={"예시) 평생 짜장 먹기"}
                        registerObj={register("option1Text")}
                    />
                    <InputGroup
                        label={"2번 선택지 항목"}
                        id={"option2Text"}
                        placeholder={"예시) 평생 짬뽕 먹기"}
                        registerObj={register("option2Text")}
                    />
                </VoteFieldsFlex>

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

export default PostCreatePage;
