import { BattleGround, BattleTitle, VoteCard, VoteSection } from "../../styles/PostStyle.tsx";
import { GiCrossedSwords } from "react-icons/gi";
import { LuDroplets, LuFlame } from "react-icons/lu";
import type { Post } from "../../types/post.type.ts";
import postApi from "../../api/user/postApi.ts";

type Props = {
    post: Post;
}

function PostVote({ post }: Props) {
    const onVote = async (option: 1 | 2) => {
        try {
            await postApi.votePost(post.id, option);
            // 투표가 끝났으니 재투표가 안 되도록 투표 박스는 없앨 거고,
            // 화면을 그래프로 갱신
        } catch (err) {
            alert("투표가 정상적으로 반영되지 못했습니다. 다시 시도해 주세요.")
            console.error(err);
        }
    }

    return (
        <BattleGround>
            <BattleTitle>
                <GiCrossedSwords size={24} color={"#ef4444"} />
                당신의 선택은?
            </BattleTitle>

            <VoteSection>
                <VoteCard color={"#ef4444"} onClick={() => {onVote(1)}}>
                    <LuFlame size={32} />
                    <h3>{post.option1Text}</h3>
                    <p>클릭하여 1번에 투표</p>
                </VoteCard>
                <VoteCard color={"#3b82f6"} onClick={() => {onVote(2)}}>
                    <LuDroplets size={32} />
                    <h3>{post.option2Text}</h3>
                    <p>클릭하여 2번에 투표</p>
                </VoteCard>
            </VoteSection>
        </BattleGround>
    );
}

export default PostVote;
