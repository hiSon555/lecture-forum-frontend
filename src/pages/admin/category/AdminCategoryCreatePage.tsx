import {
    AdminButtonGroup,
    AdminContainer,
    AdminForm,
    AdminPageHeader,
    AdminTitle,
} from "../../../styles/AdminStyles.ts";
import Card from "../../../components/common/card/Card.tsx";
import InputGroup from "../../../components/common/input/InputGroup.tsx";
import Button from "../../../components/common/button/Button.tsx";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import {
    type AdminCreateCategoryInputType,
    adminCreateCategorySchema,
} from "../../../schemas/admin/category/adminCreateCategorySchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import axiosInstance from "../../../api/axiosInstance.ts";

function AdminCategoryCreatePage() {
    const navigate = useNavigate();
    // 화면을 다 만들었는데, 기능 코드를 작성하기 위해서는 (input에 대한 관리) 2가지 방법 중 하나를 선택 해야 함
    // 1. 입력이 하나 밖에 없는데 굳이 react-hook-form을 써야 되는가? 그냥 state로 할까?
    // 2. 그대로 react-hook-form => 2번 ㄱㄱ

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<AdminCreateCategoryInputType>({
        resolver: zodResolver(adminCreateCategorySchema),
        mode: "onBlur",
    });

    const onSubmit = async (input: AdminCreateCategoryInputType) => {
        try {
            await axiosInstance.post("/admin/category", input)
            navigate("/admin/category/")
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>새 카테고리 추가</AdminTitle>
            </AdminPageHeader>

            <Card padding={"32px"}>
                <AdminForm onSubmit={handleSubmit(onSubmit)}>
                    <InputGroup
                        id={"name"}
                        label={"카테고리 이름"}
                        placeholder={"추가할 카테고리명을 입력하세요 (최대 50자)"}
                        registerObj={register("name")}
                        errorMessage={errors.name?.message}
                    />
                    <AdminButtonGroup $align={"right"}>
                        <Button
                            color={"secondary"}
                            variant={"text"}
                            as={Link}
                            to={"/admin/category"}>
                            취소
                        </Button>
                        <Button color={"primary"} variant={"contained"} type={"submit"} disabled={isSubmitting}>
                            등록
                        </Button>
                    </AdminButtonGroup>
                </AdminForm>
            </Card>
        </AdminContainer>
    );
}

export default AdminCategoryCreatePage;
