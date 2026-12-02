import Button from "../../../components/common/button/Button.tsx";
import { Link } from "react-router";
import { AdminContainer, AdminPageHeader, AdminTitle } from "../../../styles/AdminStyles.ts";

function AdminCategoryListPage() {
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
        </AdminContainer>
    );
}

export default AdminCategoryListPage;
