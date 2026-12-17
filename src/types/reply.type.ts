import type { User } from "./user.type.ts";

export type Reply = {
    id: number;
    createdAt: number;
    updatedAt: number;
    content: string;
    // Pick 제네릭 타입 : 기반이 되는 타입에서 몇 개의 항목을 내가 뽑아 새로 만들 때
    user: Pick<User, 'id' | 'nickName'>
}