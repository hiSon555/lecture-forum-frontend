import { useForm } from "react-hook-form";
import { type ReplyInputType, replySchema } from "../../../schemas/reply/replySchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { StyledReplyForm } from "../../../styles/ReplyStyle.tsx";
import TextareaGroup from "../../common/textarea/TextareaGroup.tsx";
import Button from "../../common/button/Button.tsx";
import replyApi from "../../../api/user/replyApi.ts";
import type { Reply } from "../../../types/reply.type.ts";
import { type Dispatch, type SetStateAction, useEffect } from "react";

type Props = {
    postId: number;
    loadReplyList: () => Promise<void>;
    isEditing?: boolean;
    reply?: Reply;
    setIsEditing?: Dispatch<SetStateAction<boolean>>
};

function ReplyForm({ postId, loadReplyList, isEditing, reply, setIsEditing }: Props) {
    // 댓글 등록을 이 안에서 구현할 텐데 필요한 값은 postId가 필요함

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ReplyInputType>({
        resolver: zodResolver(replySchema),
        mode: "onBlur",
    });

    // 컴포넌트와 함수와의 차이
    // 컴포넌트는 하나의 매개변수에 객체로 만들어진 Props를 전달해주고,
    // 함수는 여러개의 매개변수에 각각의 값을 직접 전달해줌
    // + 리액트 엔진은 Props를 지속적으로 감시하는 기능을 걸어주고 있다.

    // 리액트에서 컴포넌트를 화면에 출력을 해줄 때에는 타이밍의 문제가 생김
    //          => 리액트의 생명주기

    useEffect(() => {
        if (isEditing && reply) {
            setValue("content", reply.content)
        }
    }, [isEditing, reply, setValue]);

    const onSubmit = async (data: ReplyInputType) => {
        try {
            if (isEditing && reply && setIsEditing) {
                await replyApi.updateReply(reply.id, data);
                setIsEditing(false);
            } else {
                await replyApi.createReply(postId, data);
                reset();
            }
            await loadReplyList();
        } catch (err) {
            alert("댓글 작성 중 오류가 발생하였습니다.");
            console.log(err);
        }
    }

    return (
        <StyledReplyForm onSubmit={handleSubmit(onSubmit)}>
            <div
                style={{
                    flex: 1,
                }}>
                <TextareaGroup
                    style={{ minHeight: 40 }}
                    placeholder={"토론에 대한 의견을 남겨주세요"}
                    registerObj={register("content")}
                    errorMessage={errors.content?.message}
                />
            </div>
            <Button color={"primary"} variant={"contained"} disabled={isSubmitting}>
                {isEditing ? "수정" : "저장"}
            </Button>
        </StyledReplyForm>
    );
}

export default ReplyForm;
