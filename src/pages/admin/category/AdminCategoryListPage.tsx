import Button from "../../../components/common/button/Button.tsx";
import { Link } from "react-router";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminLoadingText,
    AdminPageHeader,
    AdminTable,
    AdminTd,
    AdminTh,
    AdminTitle,
} from "../../../styles/AdminStyles.ts";
import { useEffect, useState } from "react";
import { type Category, CategoryState } from "../../../types/category.type.ts";
import Card from "../../../components/common/card/Card.tsx";
import Badge from "../../../components/common/badge/Badge.tsx";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import adminCategoryApi from "../../../api/admin/adminCategoryApi.ts";

function AdminCategoryListPage() {
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        // useEffect에 들어가는 첫 번째 매개변수의 함수엔 async가 붙으면 안 됨

        const loadCategories = async () => {
            // useEffect 안에서 비동기함수를 async - await 방법으로 사용할 거라면
            // 그 비동기 함수를 사용하는 함수를 만들어서 감싸주고, 그걸 실행하도록 문법에 맞춰 작성해야 함

            // .then().catch() 로 쓴 것을 async - await 바꾼 코드
            try {
                const data = await adminCategoryApi.fetchCategoryList();
                // axios는 json 가공처리를 자동으로 해줌
                // response.data 에 백엔드가 보내온 body 값이 들어감
                setCategories(data);
            } catch (err) {
                console.log(err);
                alert("카테고리 목록을 불러오는데 실패했습니다.");
            } finally {
                setLoading(false);
                console.log(categories);
            }
        };

        loadCategories().then(() => {});
    }, []);

    const handleToggleCategoryStatus = async (id: number) => {
        try {
            // 1. 백엔드에게 "이 일련번호의 상태를 바꿔줘"
            const data = await adminCategoryApi.toggleCategoryStatus(id);
            // 2. 응답이 도착됨

            // 3. (성공이면) 목록 갱신

            // 변경 작업을 하게 되면, 진짜 DB의 '변경'만 끝나는 거지
            // 우리가 화면에 출력해주는 categories의 데이터는 변하지 않음

            // 1. 전체 목록을 다시 백엔드에게 요청해서 받아와서 categories (목록) 전체를 바꿔주든가
            //      -> 장점 : 화면에 출력되는 내용이 백엔드가 "진짜" 제공해주는 내용으로 바뀌니까 데이터가 진실됨
            //      -> 단점 : 목록을 다시 백엔드에게 요청해야 하므로,ㅣ 백엔드가 응답하는 시간도 필요하고 2중 일을 해야함

            // 2. 백엔드에게 목록을 달라는 요청을 다시 하지 않고, FE가 갖고 있는 categories 안에 해당 일련 번호의 상태값만 바꿔주든가
            //    프론트엔드가 갖고 있는 categories 안에 해당 일련 번호의 상태값만 바꿔주든가
            //      -> 장점 : 프론트엔드 입장에서 즉시 적용하고, 백엔드 입장에서는 일이 반으로 줄어드는 효과
            //      -> 단점 : 데이터의 주인이 아닌 프론트엔드가 데이터를 수정하는 일이니 오차가 발생될 수 있음

            // 2번으로 진행해서
            // 내가 현재 갖고 있는 목록이 저장된 categories 중,
            // 변경 작업이 이루어진 id가 동일한 항목에 대해서만 result를 가지고 status를 바꿔주겠다.
            setCategories(prev =>
                prev.map(item => (item.id === id ? { ...item, staus: data.status } : item)),
            );
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>카테고리 관리</AdminTitle>
                <Button
                    color={"primary"}
                    variant={"contained"}
                    as={Link}
                    to={"/admin/category/create"}>
                    + 카테고리 추가
                </Button>
                <></>
            </AdminPageHeader>

            <Card padding={"32px"}>
                {loading ? (
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                ) : (
                    <AdminTable>
                        <thead>
                            <tr>
                                <AdminTh $width={"10%"}>ID</AdminTh>
                                <AdminTh $width={"65%"}>카테고리명</AdminTh>
                                <AdminTh $width={"15%"}>상태</AdminTh>
                                <AdminTh $width={"15%"}>관리</AdminTh>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.length === 0 && (
                                <tr>
                                    <AdminTd colSpan={4}>등록된 카테고리가 없습니다.</AdminTd>
                                </tr>
                            )}
                            {categories.map(item => (
                                <tr key={item.id}>
                                    <AdminTd>{item.id}</AdminTd>
                                    <AdminTd>{item.name}</AdminTd>
                                    <AdminTd>
                                        <Badge
                                            color={
                                                item.status === CategoryState.ACTIVE
                                                    ? "success"
                                                    : "secondary"
                                            }>
                                            {item.status === CategoryState.ACTIVE
                                                ? "활성"
                                                : "비활성"}
                                        </Badge>
                                    </AdminTd>
                                    <AdminTd>
                                        <AdminButtonGroup>
                                            <Button
                                                color={"primary"}
                                                variant={"icon"}
                                                as={Link}
                                                to={`/admin/category/edit/${item.id}`}>
                                                <FiEdit />
                                            </Button>
                                            <Button
                                                color={"error"}
                                                variant={"icon"}
                                                onClick={() => handleToggleCategoryStatus(item.id)}>
                                                <FiTrash2 />
                                            </Button>
                                        </AdminButtonGroup>
                                    </AdminTd>
                                </tr>
                            ))}
                        </tbody>
                    </AdminTable>
                )}
            </Card>
        </AdminContainer>
    );
}

export default AdminCategoryListPage;
