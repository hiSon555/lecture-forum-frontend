import { useForm } from "react-hook-form";
import {
    type UpdateUserInputType,
    updateUserSchema,
} from "../../../schemas/user/updateUserSchema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import {
    PostTitle,
    FormWrapper,
    PostContainer,
    PostPageHeader,
} from "../../../styles/PostStyle.tsx";
import Card from "../../../components/common/card/Card.tsx";
import InputGroup from "../../../components/common/input/InputGroup.tsx";
import { useAuthStore } from "../../../stores/authStore.ts";
import { AdminButtonGroup } from "../../../styles/AdminStyles.ts";
import Button from "../../../components/common/button/Button.tsx";
import userApi from "../../../api/user/userApi.ts";
import { isAxiosError } from "axios";

function MyPageUpdateUser() {
    const navigate = useNavigate();
    const { user, updateUser } = useAuthStore();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setValues,
    } = useForm<UpdateUserInputType>({
        resolver: zodResolver(updateUserSchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadUser = async () => {
            try {
                const result = await userApi.getMe();
                setValues({
                    nickName: result.nickName,
                    email: result.email,
                    phoneNumber: result.phoneNumber,
                }); // react-hook-form이 관리하는 state 값을 갱신하는 내용

                updateUser(result); // authStore가 가지고 있는 user 항목을 갱신하는 내용
            } catch (err) {
                console.log(err);
                alert("사용자 정보를 조회하는데 실패하였습니다.");
                navigate("/");
            }
        };

        loadUser().then();
    }, [setValues, navigate, updateUser]);

    const onSubmit = async (input: UpdateUserInputType) => {
        try {
            const result = await userApi.updateUser(input);
            setValues({
                nickName: result.nickName,
                email: result.email,
                phoneNumber: result.phoneNumber,
            });
            alert("사용자 정보 변경이 완료되었습니다.");
        } catch (err) {
            console.log(err);
            let errorMessage = "회원 정보 수정 중 오류가 발생되었습니다.";
            if (isAxiosError(err)) {
                errorMessage = err.response?.data.message || errorMessage;
            }
            alert(errorMessage);
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>
                    회원정보 수정 <small>소중한 내 정보를 최신 상태로 관리하세요.</small>
                </PostTitle>
            </PostPageHeader>

            <Card>
                <FormWrapper onSubmit={handleSubmit(onSubmit)}>
                    <InputGroup
                        label={"아이디"}
                        id={"username"}
                        readOnly={true} // 읽기 전용
                        disabled={true} // 사용(선택) 불가
                        value={user?.username}
                    />
                    <InputGroup
                        label={"닉네임"}
                        id={"nickName"}
                        registerObj={register("nickName")}
                        placeholder={"새로운 닉네임을 입력해주세요."}
                        errorMessage={errors.nickName?.message}
                    />
                    <InputGroup
                        label={"이메일"}
                        id={"email"}
                        registerObj={register("email")}
                        placeholder={"새로운 이메일을 입력해주세요."}
                        errorMessage={errors.email?.message}
                    />
                    <InputGroup
                        label={"전화번호"}
                        id={"phoneNumber"}
                        registerObj={register("phoneNumber")}
                        placeholder={"010-xxxx-xxxx"}
                        errorMessage={errors.phoneNumber?.message}
                    />
                    <AdminButtonGroup $align={"right"}>
                        <Button
                            color={"success"}
                            variant={"contained"}
                            type={"submit"}
                            disabled={isSubmitting}>
                            변경
                        </Button>
                    </AdminButtonGroup>
                </FormWrapper>
            </Card>
        </PostContainer>
    );
}

export default MyPageUpdateUser;
