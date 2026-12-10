import { Link, useParams } from "react-router";
import Button from "../../components/common/button/Button.tsx";
import { PostContainer, PostPageHeader, PostTitle } from "../../styles/PostStyle.tsx";

function PostListPage() {
    // /category/:id
    const { id: categoryId } = useParams<{ id: string }>();

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    게시판 <small>총 ?개의 글</small>
                </PostTitle>
                <Button
                    color={"primary"}
                    variant={"contained"}
                    as={Link}
                    to={`/post/create/${categoryId}`}>
                    글쓰기
                </Button>
            </PostPageHeader>
        </PostContainer>
    );
}

export default PostListPage;