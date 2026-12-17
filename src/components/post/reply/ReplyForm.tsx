import { useForm } from "react-hook-form";
import { type ReplyInputType, replySchema } from "../../../schemas/reply/replySchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { StyledReplyForm } from "../../../styles/ReplyStyle.tsx";
import TextareaGroup from "../../common/textarea/TextareaGroup.tsx";
import Button from "../../common/button/Button.tsx";
import replyApi from "../../../api/user/replyApi.ts";

type Props = {
    postId: number;
    loadReplyList: () => Promise<void>;
};

function ReplyForm({ postId, loadReplyList }: Props) {
    // 댓글 등록을 이 안에서 구현할 텐데 필요한 값은 postId가 필요함

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ReplyInputType>({
        resolver: zodResolver(replySchema),
        mode: "onBlur",
    });

    const onSubmit = async (data: ReplyInputType) => {
        try {
            await replyApi.createReply(postId, data);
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
                저장
            </Button>
        </StyledReplyForm>
    );
}

export default ReplyForm;
