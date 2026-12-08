import { useForm } from "react-hook-form";
import {
    type AdminCreateUserInputType,
    adminCreateUserSchema,
} from "../../../../schemas/admin/user/adminCreateUserSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminForm,
    AdminPageHeader,
    AdminTitle,
} from "../../../../styles/AdminStyles.ts";
import Card from "../../../../components/common/card/Card.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import SelectGroup from "../../../../components/common/select/SelectGroup.tsx";
import { genderOptions, roleOptions } from "../../../../types/user.type.ts";
import { AuthRootErrorMessage } from "../../../../styles/AuthStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import adminUserApi from "../../../../api/admin/adminUserApi.ts";
import { useNavigate } from "react-router";
import * as axios from "axios";

function AdminUserCreatePage() {
    const navigate = useNavigate();
    // 사용자 생성 화면을 출력하기 위해 해야 되는 일

    // react-hook-form => zod
    // 회원가입 스키마를 그대로 쓸 순 없음 + role
    const {
        register,       // input에 react-hook-form이 관리하고 있는 state를 연결하는 도구 등록 기능
        handleSubmit,   // 제출 직전, 최종 검증하고 통과되면 그 뒤에 우리(사용자)가 써 놓은 함수로 전달
        setError,
        formState: { errors, isSubmitting },
    } = useForm<AdminCreateUserInputType>({
        resolver: zodResolver(adminCreateUserSchema),
        mode: "onBlur",
    });

    const onSubmit = async (input: AdminCreateUserInputType) => {
        // 들어온 입력값 input을 가지고, 백엔드에게 요청
        try {
            await adminUserApi.createUser(input);   // 함수를 실행했을 때 return값이 있어도 필요 없으면 안 받아도 됨
            alert ("사용자 생성이 완료되었습니다.");
            navigate("/admin/user");
        } catch (err) {
            console.log(err);
            let errorMessage = "회원가입 중 오류가 발생하였습니다."
            if (axios.isAxiosError(err)) {
                // 에러가 발생했을 때, 그게 axios(통신)에서 발생한 에러가 맞다면
                // BE에서 보내준 에러 메세지를 errorMessage에 담아라
                errorMessage = err.response?.data?.message || errorMessage;
            } else if (err instanceof Error) {
                // axios 에러가 아니라, jS 표준 에러 형식이라면,
                errorMessage = err.message
            }
            setError("root", {message: errorMessage})
        }
    }

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>새 사용자 추가</AdminTitle>
            </AdminPageHeader>

            <Card>
                <AdminForm onSubmit={handleSubmit(onSubmit)}>
                    <InputGroup
                        label={"아이디"}
                        id={"username"}
                        errorMessage={errors.username?.message}
                        registerObj={register("username")}
                        placeholder={"4자 이상 필요"}
                    />
                    <InputGroup
                        label={"비밀번호"}
                        id={"password"}
                        registerObj={register("password")}
                        errorMessage={errors.password?.message}
                        type={"password"}
                        placeholder={"6자 이상 필요"}
                    />
                    <InputGroup
                        label={"닉네임"}
                        id={"nickName"}
                        registerObj={register("nickName")}
                        errorMessage={errors.nickName?.message}
                        placeholder={"2자 이상 필요"}
                    />
                    <InputGroup
                        label={"이메일"}
                        id={"email"}
                        registerObj={register("email")}
                        errorMessage={errors.email?.message}
                        type={"email"}
                    />
                    <InputGroup
                        label={"전화번호"}
                        id={"phoneNumber"}
                        registerObj={register("phoneNumber")}
                        errorMessage={errors.phoneNumber?.message}
                        type={"tel"}
                    />
                    <SelectGroup
                        options={genderOptions}
                        label={"성별"}
                        id={"gender"}
                        errorMessage={errors.gender?.message}
                        registerObj={register("gender")}
                    />
                    <SelectGroup
                        options={roleOptions}
                        label={"유형"}
                        id={"role"}
                        errorMessage={errors.role?.message}
                        registerObj={register("role")}
                    />

                    {errors.root && (
                        <AuthRootErrorMessage>{errors.root.message}</AuthRootErrorMessage>
                    )}
                    <AdminButtonGroup $align={"right"}>
                        <Button color={"primary"} variant={"contained"}>취소</Button>
                        <Button
                            color={"success"}
                            variant={"contained"}
                            type={"submit"}
                            disabled={isSubmitting}>
                            등록
                        </Button>
                    </AdminButtonGroup>
                </AdminForm>
            </Card>
        </AdminContainer>
    );
}

export default AdminUserCreatePage;
