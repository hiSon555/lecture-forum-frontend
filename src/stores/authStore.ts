import type { User } from "../types/user.type.ts";
import { create } from "zustand/react";
import { persist } from "zustand/middleware";

type AuthState = {
    // 값을 저장하는 프로퍼티
    isLoggedIn: boolean; // 로그인 됐는지 안 됐는지만 알고 싶을 때 사용
    token: string | null; // 신분증 저장
    user: User | null; // 사용자 상세 정보

    // 저장된 값을 바꿀 수 있도록 외부에서 사용하게 하는 기능 프로퍼티
    // '로그인'이라고 하는 행위가 일어날 때, zustand가 해야 하는 일만 적음
    login: (user: User, token: string) => void; // token과 user의 항목을 받아서 저장하고, isLoggedIn을 true로 바꾸는 일
    logout: VoidFunction; // token과 user의 항목의 값을 비우고, isLoggedIn을 false로 바꾸는 일
    updateUser: (user: User) => void;   // 사용자 정보만 바꾸는 일
};

export const useAuthStore = create<AuthState>()(
    persist(
        set => ({
            isLoggedIn: false,
            token: null,
            user: null,
            login: (user: User, token: string) => set({ isLoggedIn: true, token, user }),
            logout: () => set({ isLoggedIn: false, token: null, user: null }),
            updateUser: (user: User) => set({ user }),
        }),
        { name: "auth-storage" },
    ),
);
