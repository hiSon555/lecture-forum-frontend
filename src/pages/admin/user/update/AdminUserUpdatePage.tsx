import { useForm } from "react-hook-form";
import {
    type AdminUpdateUserInputType,
    adminUpdateUserSchema,
} from "../../../../schemas/admin/user/adminUpdateUserSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminForm,
    AdminLoadingText,
    AdminPageHeader,
    AdminTitle,
} from "../../../../styles/AdminStyles.ts";
import Card from "../../../../components/common/card/Card.tsx";
import { useEffect, useState } from "react";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import SelectGroup from "../../../../components/common/select/SelectGroup.tsx";
import { genderOptions, roleOptions } from "../../../../types/user.type.ts";
import { AuthRootErrorMessage } from "../../../../styles/AuthStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import adminUserApi from "../../../../api/admin/adminUserApi.ts";
import { Link, useNavigate, useParams } from "react-router";

function AdminUserUpdatePage() {
    const navigate = useNavigate();
    // react-hook-form -> zod schema
    const [loading, setLoading] = useState(false);
    const { id } = useParams<{ id: string }>();

    const {
        register,
        handleSubmit,
        setError,
        setValues,
        formState: { errors, isSubmitting },
    } = useForm<AdminUpdateUserInputType>({
        resolver: zodResolver(adminUpdateUserSchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadUser = async () => {
            try {
                const parseId = Number(id);
                if (isNaN(parseId)) {
                    throw new Error("ID 오류");
                }
                const user = await adminUserApi.fetchUserById(parseId);
                setValues({
                    nickName: user.nickName,
                    email: user.email,
                    phoneNumber: user.phoneNumber,
                    gender: user.gender,
                    role: user.role,
                });
            } catch (err) {
                console.log(err);
                alert("사용자 정보를 불러오는 도중 오류가 발생하였습니다.");
                navigate("/admin/user");
            } finally {
                setLoading(false);
            }
        };
        loadUser().then();
    }, []);

    const onSubmit = async (input: AdminUpdateUserInputType) => {
        try {
            // input을 백엔드에게 전달하는 순간, 비밀번호는 바뀜
            // input.password = ""이니까
            // 그렇기에 여기에서 BE에 보내기 전에 재조립을 해야 함
            const { password, ...etc } = input;
            const sendData: AdminUpdateUserInputType = {
                ...etc,
                password: password !== "" ? password : undefined,
            }
            const user = await adminUserApi.updateUser(Number(id), sendData);
            alert("사용자 정보 수정이 완료되었습니다.");
            // setValue("password", "");   // 업데이트가 끝났으니, 지금 입력된 것들이 최신이라고 치고 진행
            setValues({
                nickName: user.nickName,
                email: user.email,
                phoneNumber: user.phoneNumber,
                gender: user.gender,
                role: user.role,
            });
        } catch (err ){
            console.log(err);
            setError("root", { message: "사용자 정보 수정이 실패되었습니다."})
        }
    }

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>사용자 정보 변경</AdminTitle>
            </AdminPageHeader>

            <Card>
                {loading ? (
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                ) : (
                    <AdminForm onSubmit={handleSubmit(onSubmit)}>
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
                            <Button color={"primary"} variant={"contained"} as={Link} to={"/admin/user"}>
                                취소
                            </Button>
                            <Button
                                color={"success"}
                                variant={"contained"}
                                type={"submit"}
                                disabled={isSubmitting}>
                                등록
                            </Button>
                        </AdminButtonGroup>
                    </AdminForm>
                )}
            </Card>
        </AdminContainer>
    );
}

export default AdminUserUpdatePage;
