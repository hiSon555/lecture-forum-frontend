import type { Reply } from "../../types/reply.type.ts";
import { useEffect, useState } from "react";
import replyApi from "../../api/user/replyApi.ts";
import { EmptyMessage, ReplyContainer, ReplyList, ReplyTitle } from "../../styles/ReplyStyle.tsx";
import { LuMessageSquare } from "react-icons/lu";
import ReplyForm from "./reply/ReplyForm.tsx";
import ReplyItem from "./reply/ReplyItem.tsx";
import Pagination from "../common/pagination/Pagination.tsx";

type Props = {
    postId: number;
};

function PostReply({ postId }: Props) {
    // 댓글 목록을 출력해야 되는 상황이므로, 페이지네이션이 필요함
    // 게시글 목록(PostListPage)에서는 page라는 값을 쿼리스트링에 포함시켜서 '뒤로 가기'에 대응시켰음

    // 만약, 뒤로가기를 했을 때 '댓글의 이전 페이지'로 이동시켜야 된다면
    // 동일하게 쿼리스트링에 page를 포함시켜서 '뒤로 가기'에 대응시키면 됨

    // 하지만, 뒤로가기 했을 때 페이지네이션과 관련 없이 '글 목록으로 이동시켜야 된다면
    // 쿼리스트링에 저장시켜 주소값을 바꾸면 안 되고, 다른 저장 방식을 고려해야 함
    const SIZE = 20;
    const [page, setPage] = useState(1);
    const [list, setList] = useState<Reply[]>([]);
    const [total, setTotal] = useState(0);

    const loadReplyList = async (p?: number) => {
        if (!p) p = 1;
        try {
            const result = await replyApi.fetchReplyList(postId, p, SIZE);
            setList(result.list);
            setTotal(result.total);
            setPage(result.page);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        loadReplyList().then(() => {});
    }, []);

    // const deleteReplyFromList = (replyId: number) => {
    //     // 지금 현재 있는 list에서 해당 댓글만 삭제해서 갱신하는 역할의 함수
    //     // setList(현재 있는 배열을 기준으로, 매개변수로 들어온 replyId를 갖고 있는 녀석만 뺀 새로운 배열로 갱신해줘
    //
    //     // 배열.filter(함수) : 각 요소를 순회해가면서 조건에 일치하는 것들만 남겨서 새로운 배열을 반환
    //     // prev.filter((현재 순회요소) => 들어온 replyId와 현재 순회요소의 id가 같지 않은 것만 남겨라)
    //     setList((prev) => prev.filter((item) => replyId !== item.id));
    //     setTotal((prev) => prev - 1);        // 페이지네이션은 보정해줄 수 있겠지만 화면에 19개 남는 건 어쩔 수 없음
    // }

    return (
        <ReplyContainer>
            <ReplyTitle>
                <LuMessageSquare size={20} />
                댓글 <span className={"count"}>{total}</span>
            </ReplyTitle>

            <ReplyForm postId={postId} loadReplyList={loadReplyList} />

            <ReplyList>
                {list.length === 0 && <EmptyMessage>등록된 댓글이 없습니다.</EmptyMessage>}
                {list.map(item => (
                    <ReplyItem key={item.id} item={item} loadReplyList={loadReplyList} postId={postId}/>
                ))}
            </ReplyList>

            <Pagination currentPage={page} totalPage={Math.ceil(total / SIZE)} onPageChange={loadReplyList} />
        </ReplyContainer>
    );
}

export default PostReply;
