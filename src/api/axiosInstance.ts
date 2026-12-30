// 환경변수라는 건 프로그램 바깥의 파일임 <- 프로그램 실행 자체와는 관련이 없음
// 환경변수에서 불러오는 값은 string | undefined
// 그렇게 타입 추론된 변수를 쓰려면 내로잉을 매번 해줘야 함
// 그게 귀찮으니까 애초에 ""으로 논리합 처리해서 값이 없으면 ""이 변수에 들어가도록 함
import * as axios from "axios";
import { useAuthStore } from "../stores/authStore.ts";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || ""; // string화 함 => string | undefined로 넓히면 귀찮아지니까 타입 고정

const api = axios.create({
    baseURL: BASE_URL, // 통신을 진행할 상대의 기본 주소 (필수)
    timeout: 5000, // 통신 요청을 했을 때, 실패됐다고 판단하는 타임아웃 시간 (ms 단위 : 5초)
    withCredentials: true, // CORS 요청을 허용할지 여부
});

export default api;

// 인터셉터 : 요청을 보내기 전 또는 응답이 처리되기 전에 axios가 내용을 가로채서 내용을 변경할 수 있도록 도와주는 장치

// 리퀘스트에 해당하는 인터셉터는 api.interceptors.request에 등록할 수 있고,
// api.interceptors.request.use() 메서드에 해당 내용을 매개변수에 함수로서 작성
// 그렇게 집어넣는 함수의 매개변수 첫 자리에는 Request를 보낼 떄의 설정 정보가 들어옴
api.interceptors.request.use(config => {
    // 우리가 프론트엔드 프로그램에서 신분증과 사용자 정보를 갖고 있는 AuthStore에서 토큰 정보를 꺼내다가
    // 매 요청 때 나가는 req 택배 박스에 담아줘야 함
    const { token } = useAuthStore.getState(); // 화면이 아닌 기능의 함수는 겟스테이트로

    // 사용자가 로그인 하고 있을 때에도 발동, 로그인이 안 되어져 있을 때에도 발동됨
    // 즉, token이 있을 수도 없을 수도 있음
    // 고려해보니 목적이 바뀜. token이 있을 때에만 req 택배 박스에 담아줘야 됨
    if (token) {
        // token이 있을 때에만 요청(request) 헤더에 토큰 정보를 기재해서 보냄
        // config.headers <- axios를 사용할 때 HTTP 메세지 헤더는 이렇게 접근 가능

        // HTTP 규약으로, 이러한 신분증(token) 정보는 꼭 'Authorization' 이라는 key에 값으로 입력해줘야 되며,
        // 심지어 값에 token(신분증 값)만 넣는 게 아니라 꼭 Bearer 라는 글자를 앞에 붙여서 넣어줘야 됨
        config.headers.Authorization = `Bearer ${token}`;

        // 토큰 앞에 붙이는 prefix(접두사)를 붙이는 이유
        // Bearer : 뒤에 나오는 token은 JWT Token 처럼 string으로 암호화된 값
        // Basic : Base64로 인코딩된 값
        // Digest : MD5 형식으로 암호화된 값
    }
    return config;
});

// api.interceptors.response.use에는 그렇게 axios를 사용해서 요청한 응답이 도착했을 때,
// 응답을 실제 사용하기 이전, 해야할 일에 대해서 등록할 수 있음
api.interceptors.response.use(
    response => {
        // 응답이 정상적일 때 무엇을 해야 되는가
        return response.data;
    },
    error => {
        // 200번대가 아니라, 다른 번호(4xx, 5xx일 때 무엇을 해야하는가)
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            // AuthStore에 존재하는 isLoggedIn, user, token 을 날려야 함
            const { token, logout } = useAuthStore.getState();
            if (token) {
                logout();

                // 지금 코드로는, 이 사용자를 그대로 '그 주소'에 남겨두어도
                // loader가 동작해서 후처리를 진행해줄 것임
                // 사용자를 이동시킬 필요가 있었다면?
                // 이 곳은 컴포넌트 ( react-router 내부 x ) 가 아님.
                // useNavigate를 쓸 수 없음
                // redirect("");    -> 순수 js가 제공하는 기능
                // window에 접근해서 제공되는 기능을 이용해야 함
                // 여기에서 이야기하는 window는 이 프로그램이 구동 중인 웹브라우저를 뜻함
                window.location.replace("auth/login");


            }
        }

        // axios를 사용할 때에는 호출부에는 try-catch가 존재하고
        // 호출부에 있는 그 일꾼이 실패를 전달해줄 수 있도록 reject하면서 그 error를 담아줌
        return Promise.reject(error);
    },
);
