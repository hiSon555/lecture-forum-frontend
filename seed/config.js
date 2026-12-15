import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

// 화면과 관련이 없는, BE가 제공해준 API를 통해 시딩을 하기 위한 설정을 마련
// 환경설정파일 (.env)에 있는 값을 불러와서 저장해놓는 파일
// 이 시딩 프로그램은 react와 관련이 없고, vite를 쓰지 않기 때문

// 불러와야 되는 환경설정 파일이 어디에 존재하는지 콕 찝어 알려줘야 됨

// 1. 지금 현재 이 파일의 위치를 뽑고
const __filename = fileURLToPath(import.meta.url);
// 2. 이 파일의 위치 중 경로만 잘라냄
const __dirname = path.dirname(__filename);

// 환경설정 파일의 위치는, __dirname에서 상위로 한 층 올라간 곳에 존재

dotenv.config({ path: path.join(__dirname, "../.env") });

export const BASE_URL = process.env.VITE_API_BASE_URL;
export const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

// jS 파일과 TS는 서로 호환되지 않음