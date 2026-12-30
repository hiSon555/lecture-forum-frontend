import { type ReactNode, useEffect, useState } from "react";
import { useAuthStore } from "../../stores/authStore.ts";
import userApi from "../../api/user/userApi.ts";

type Props = {
    children: ReactNode;
};

function AuthProvider({ children }: Props) {
    // AuthProvider는 화면에는 아무런 영향을 주지 않고,
    // 자식으로 들어온 녀석을 화면에 출력해줄 뿐,

    // 토큰을 체크하고, 사용자 정보를 검증하는 일을 함

    // BE에게 확인이 끝나지 않았을 때에는 화면이 아무것도 그려지지 않게 하고
    // 확인이 끝나면, 화면이 그려지도록 하는 '상태'를 저장하는 state
    const [initialized, setInitialized] = useState(true);
    const { isLoggedIn, token } = useAuthStore();

    useEffect(() => {
        const checkAuthValidity = async () => {
            if (isLoggedIn && token) {
                try {
                    const result = await userApi.getMe();
                    // AuthStore에 저장이 되어져 있는 user의 최신 정보를 갱신
                    useAuthStore.setState({ user: result });

                } catch (err) {
                    console.log(err);
                    useAuthStore.setState({ user: null, token: null, isLoggedIn: false });
                    // 여기에 도착했다는 이야기는, 로그인이 예전엔 되어져 있었는데 토큰이 뭔가 문제가 있어서 도착
                    // 그렇다면, 사용자를 메인화면에 남겨둘 것인가?
                    // 로그인이 풀렸으면, 풀렸다는 걸 알려주고 로그인 페이지로 보내야 되지 않을까?
                    // alert("로그인 세션이 만료되었거나 유효하지 않습니다. 다시 로그인해 주세요.");
                    // navigate("/auth/login");
                }
            }

            setInitialized(false);
        };

        checkAuthValidity().then();
    });

    if (initialized) return null;

    return <>{children}</>;
}

export default AuthProvider;
