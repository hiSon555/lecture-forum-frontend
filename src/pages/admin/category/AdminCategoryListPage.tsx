import Button from "../../../components/common/button/Button.tsx";
import { Link } from "react-router";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminLoadingText,
    AdminPageHeader,
    AdminTable, AdminTd,
    AdminTh,
    AdminTitle,
} from "../../../styles/AdminStyles.ts";
import { useEffect, useState } from "react";
import  { type Category, CategoryState } from "../../../types/category.type.ts";
import axiosInstance from "../../../api/axiosInstance.ts";
import Card from "../../../components/common/card/Card.tsx";
import Badge from "../../../components/common/badge/Badge.tsx";
import { FiEdit, FiTrash2 } from "react-icons/fi";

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
                const response = await axiosInstance.get("admin/category");
                // axios는 json 가공처리를 자동으로 해줌
                // response.data 에 백엔드가 보내온 body 값이 들어감
                setCategories(response.data.data);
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

            // 2. 응답이 도착됨

            // 3. (성공이면) 목록 갱신
        } catch (err) {
            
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
                                            {item.status === CategoryState.ACTIVE ? "활성" : "비활성"}
                                        </Badge>
                                    </AdminTd>
                                    <AdminTd>
                                        <AdminButtonGroup>
                                            <Button color={"primary"} variant={"icon"} as={Link} to={`/admin/category/edit/${item.id}`}>
                                                <FiEdit />
                                            </Button>
                                            <Button color={"error"} variant={"icon"} onClick={() => handleToggleCategoryStatus(item.id)}>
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
