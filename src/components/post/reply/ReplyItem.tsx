import type { Reply } from "../../../types/reply.type.ts";
import { ReplyContent, ReplyHeader, StyledReplyItem } from "../../../styles/ReplyStyle.tsx";
import {useAuthStore} from "../../../stores/authStore.ts";
import Button from "../../common/button/Button.tsx";
import replyApi from "../../../api/user/replyApi.ts";

type Props = {
    item: Reply;
    loadReplyList: () => Promise<void>;
};

function ReplyItem({ item, loadReplyList }: Props) {
    const { user } = useAuthStore();

    const handleDelete = async (): Promise<void> => {
        try {
            await replyApi.deleteReply(item.id);
            // BE에게 요청한 삭제가 '성공'
            await loadReplyList();

        } catch (err) {
            // BE에게 요청한 삭제가 '실패'
            alert("댓글 삭제가 실패되었습니다.");
            console.log(err);
        }
    }

    return (
        <StyledReplyItem>
            <ReplyHeader>
                <div className={"author-info"}>
                    <strong>{item.user.nickName}</strong>
                    <span className={"date"}>
                        {new Date(item.createdAt).toLocaleString("ko-KR", {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </span>
                </div>
                {item.user.id === user?.id && (
                    <div style={{ display: "flex", gap: "6px" }}>
                        <Button color={"warning"} variant={"text"} onClick={}>
                            수정
                        </Button>
                        <Button color={"error"} variant={"text"} onClick={handleDelete}>
                            삭제
                        </Button>
                    </div>
                )}
            </ReplyHeader>
            <ReplyContent>{item.content}</ReplyContent>
        </StyledReplyItem>
    );
}

export default ReplyItem;
