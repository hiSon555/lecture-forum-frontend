import { useNavigate, useParams } from "react-router";
import {useCallback, useEffect, useState } from "react";
import type { InquiryType } from "../../../../types/inquiry.type.ts";
import adminInquiryApi from "../../../../api/admin/adminInquiryApi.ts";
import {
    DetailContent,
    DetailHeader,
    DetailWrapper,
    PostContainer,
    PostInfo,
    PostTitle,
} from "../../../../styles/PostStyle.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.ts";
import Button from "../../../../components/common/button/Button.tsx";
import AdminInquiryAnswerBox from "../../../../components/inquiry/AdminInquiryAnswerBox.tsx";
import AdminInquiryAnswerForm from "../../../../components/inquiry/AdminInquiryAnswerForm.tsx";

function AdminInquiryDetailPage() {
    const { inquiryId } = useParams<{ inquiryId: string }>();
    const navigate = useNavigate();

    const [inquiry, setInquiry] = useState<InquiryType | null>(null);
    const [isEdit, setIsEdit] = useState(false);

    // useCallback을 안 썼을 때의 문제점
    // loadInquiry는 AdminInquiryDetailPage가 화면에 뜰 때 1번 밖에 안 만들어짐
    // 이건, inquiryId가 바뀌어도 loadInquiry 함수는 달라지지 않음
    // useEffect와 동일하게 useCallback 의존성 배열을 맞춰서 useEffect가 재발동될 때마다 새로운 loadInquiry를 만들어서 쓰도록
    const loadInquiry = useCallback(async () => {
        const parseId = Number(inquiryId);
        if (isNaN(parseId)) return;

        try {
            const result = await adminInquiryApi.getInquiry(parseId);
            setInquiry(result);
        } catch (err) {
            console.log(err);
            alert("1:1 문의 글을 불러오는데 실패했습니다.");
        }
    }, [inquiryId]);

    //      useEffect 안에 함수를 작성을 한 건,
    //  발동될 때마다 함수가 만들어지고 없어져야 되는 함수를 자식들이 같이 이용할 수 있도록 하기 위해
    //  바깥으로 뺌 => 해당 함수는 부모 컴포넌트가 화면에 불러와질 때 딱 한 번만 만들어지게 됨
    //
    //  원래는 useEffect 안에 있음으로써, 의존성 배열의 값이 변경됨이 함수에 반영이 되었어야 됨
    //  그런데 바깥으로 뺌으로써, 의존성 배열이 바뀌어도 함수의 내용이 반영이 되지 않게 됨
    //  => useCallback을 써야 될 때는 언제인가?
    //     이런 식으로 함수가 바깥으로 빠짐으로써 의존성 배열의 의해 함수가 다시 만들어져야될 필요가 있을 때
    //     useEffect(함수, 의존성배열);
    //     useCallback(함수, 의존성배열);

    //  useEffect : 초기 렌더링이 끝난 이후에 1회 무조건 실행,
    //              의존성 배열에 존재하는 값이 변경될 경우, 재실행

    //  useCallback : 최초에 함수가 생성되어 메모리에 저장
    //                의존성 배열에 존재하는 값이 변경될 경우, 함수를 재생성

    //  loadInquiry라고 작성한 함수는 AdminInquiryDetailPage(부모 컴포넌트)가
    //  화면에 출력될 때 완성 상태로 메모리에 적재되고
    // 그걸 계속 useEffect가 불러와서 쓰게 됨 -> useEffect가 재발동 됐다는 이야기는 뭔가 상황이 바뀌었다는 의미
    // useCallback을 통해, 상황이 바뀐 걸 반영해서 함수를 재생성해달라고 사용

    //     useEffect((): void => {
    //         const loadInquiry: () => void = (): void => {
    //             // 함수를 작성을 함
    //         };
    //
    //         loadInquiry();
    //     }, []); // useEffect 안에 매개변수로 전달한 함수가 여러 번 발동을 한다
    //

    useEffect(() => {
        loadInquiry().then();
    }, [inquiryId]);

    if (!inquiry) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{inquiry.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                {new Date(inquiry.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                            <span>
                                <b>{inquiry.user && inquiry.user.nickName}</b>
                            </span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{inquiry.content}</DetailContent>

                {inquiry.answer && !isEdit ? (
                    <AdminInquiryAnswerBox
                        inquiry={inquiry}
                        loadInquiry={loadInquiry}
                        setIsEdit={setIsEdit}
                    />
                ) : (
                    <AdminInquiryAnswerForm
                        inquiry={inquiry}
                        loadInquiry={loadInquiry}
                        isEdit={isEdit}
                        setIsEdit={setIsEdit}
                    />
                )}

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/admin/inquiry`)}>
                        목록으로
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}
export default AdminInquiryDetailPage;
