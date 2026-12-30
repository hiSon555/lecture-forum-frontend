import { createBrowserRouter, redirect } from "react-router";
import MainLayout from "../layouts/MainLayout.tsx";
import HomePage from "../pages/HomePage.tsx";
import SignUpPage from "../pages/auth/signup/SignUpPage.tsx";
import SignInPage from "../pages/auth/signin/SignInPage.tsx";
import AdminLayout from "../layouts/AdminLayout.tsx";
import { useAuthStore } from "../stores/authStore.ts";
import { RoleType } from "../types/user.type.ts";
import AdminCategoryListPage from "../pages/admin/category/AdminCategoryListPage.tsx";
import AdminCategoryCreatePage from "../pages/admin/category/create/AdminCategoryCreatePage.tsx";
import AdminCategoryEditPage from "../pages/admin/category/edit/AdminCategoryEditPage.tsx";
import AdminUserListPage from "../pages/admin/user/AdminUserListPage.tsx";
import AdminUserCreatePage from "../pages/admin/user/create/AdminUserCreatePage.tsx";
import AdminUserUpdatePage from "../pages/admin/user/update/AdminUserUpdatePage.tsx";
import PostListPage from "../pages/post/PostListPage.tsx";
import PostCreatePage from "../pages/post/create/PostCreatePage.tsx";
import PostDetailPage from "../pages/post/detail/PostDetailPage.tsx";
import PostUpdatePage from "../pages/post/updatae/PostUpdatePage.tsx";
import MyPageLayout from "../components/layout/MyPageLayout.tsx";
import MyPageUpdateUser from "../pages/mypage/update/MyPageUpdateUser.tsx";
import MyPageUpdatePasswordPage from "../pages/mypage/password/MyPageUpdatePasswordPage.tsx";
import InquiryListPage from "../pages/mypage/inquiry/InquiryListPage.tsx";
import InquiryCreatePage from "../pages/mypage/inquiry/create/InquiryCreatePage.tsx";
import InquiryDetailPage from "../pages/mypage/inquiry/detail/InquiryDetailPage.tsx";
import InquiryUpdatePage from "../pages/mypage/inquiry/update/inquiryUpdatePage.tsx";
import AdminInquiryListPage from "../pages/admin/inquiry/adminInquiryListPage.tsx";
import AdminInquiryDetailPage from "../pages/admin/inquiry/detail/adminInquiryDetailPage.tsx";
import NoticeListPage from "../pages/notice/NoticeListPage.tsx";
import NoticeDetailPage from "../pages/notice/detail/NoticeDetailPage.tsx";
import AdminNoticeListPage from "../pages/admin/notice/AdminNoticeListPage.tsx";
import AdminNoticeCreatePage from "../pages/admin/notice/create/AdminNoticeCreatePage.tsx";
import AdminNoticeDetailPage from "../pages/admin/notice/detail/AdminNoticeDetailPage.tsx";
import AdminNoticeUpdatePage from "../pages/admin/notice/update/AdminNoticeUpdatePage.tsx";
import AdminDashboard from "../pages/admin/AdminDashboard.tsx";

// express(백엔드)에서 처럼, 검증 절차를 통해 사용자의 진입을 막을 필요가 있음
// react-router 패키지에서 "로더(loader)" 라는 기능을 제공함

// 라우팅을 하기 전, 로더가 미들웨어로 동작하여 접근할 수 있는지 유무를 판별

const adminLoader = () => {
    // zustand가 저장하고 있는 회원 정보에 접근해서 user.role 을 확인해야 함
    // 컴포넌트(화면)에서는 const { user } = useAuthSotre(); 로 꺼내올 수 있었음

    //이 '라우터' 파일은 화면을 띄우기 직전의 상황. 즉, 이 파일은 '컴포넌트'가 아님
    const { user, isLoggedIn } = useAuthStore.getState();

    if (!isLoggedIn) {
        alert("로그인이 필요합니다.");

        // 여기는 컴포넌트가 아님. useNavigate도 못 씀 (useNavigate는 프로그램이 그대로인 상황에 이동)
        // 컴포넌트가 아닌 함수에서 사용자를 강제 이동 시키는 명령이 jS 내장 함수 redirect()
        return redirect("/auth/signin");
    }

    if (user?.role !== RoleType.ADMIN) {
        alert("관리자만 접근할 수 있는 페이지입니다.");
        return redirect("/");
    }
    return null;
};

const guestLoader = () => {
    const { isLoggedIn } = useAuthStore.getState();

    if (isLoggedIn) {
        return redirect("/");
    }

    // 로그인이 안 되어져 있다면 통과해야 함
    return null;
};

const userLoader = () => {
    const { isLoggedIn } = useAuthStore.getState();

    if (!isLoggedIn) {
        return redirect("/");
    }
    // 로그인이 안 되어져 있다면 통과해야 함
    return null;
};

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { index: true, element: <HomePage /> },
            {
                path: "auth",
                loader: guestLoader,
                children: [
                    { path: "signin", element: <SignInPage /> },
                    { path: "signup", element: <SignUpPage /> },
                ],
            },
            {
                path: "category/:id",
                element: <PostListPage />,
            },
            {
                path: "post",
                loader: userLoader,
                children: [
                    { path: "create/:categoryId", element: <PostCreatePage /> },
                    { path: "update/:id", element: <PostUpdatePage /> },
                    { path: ":id", element: <PostDetailPage /> },
                ],
            },
            {
                path: "mypage",
                element: <MyPageLayout />,
                loader: userLoader,
                children: [
                    { path: "update-user", element: <MyPageUpdateUser /> },
                    { path: "update-password", element: <MyPageUpdatePasswordPage /> },
                    {
                        path: "inquiry",
                        children: [
                            { index: true, element: <InquiryListPage /> },
                            { path: "create", element: <InquiryCreatePage /> },
                            {
                                path: ":id",
                                children: [
                                    { index: true, element: <InquiryDetailPage /> },
                                    { path: "update", element: <InquiryUpdatePage /> },
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                path: "notice",
                children: [
                    { index: true, element: <NoticeListPage /> },
                    { path: ":id", element: <NoticeDetailPage /> },
                ],
            },
        ],
    },
    {
        path: "/admin",
        loader: adminLoader,
        element: <AdminLayout />,
        children: [
            {index: true, element: <AdminDashboard />},
            {
                path: "category",
                children: [
                    { index: true, element: <AdminCategoryListPage /> },
                    { path: "create", element: <AdminCategoryCreatePage /> },
                    { path: "edit/:id", element: <AdminCategoryEditPage /> },
                ],
            },
            {
                path: "user",
                children: [
                    { index: true, element: <AdminUserListPage /> },
                    { path: "create", element: <AdminUserCreatePage /> },
                    { path: ":id", element: <AdminUserUpdatePage /> },
                ],
            },
            {
                path: "inquiry",
                children: [
                    { index: true, element: <AdminInquiryListPage /> },
                    { path: ":inquiryId", element: <AdminInquiryDetailPage /> },
                ],
            },
            {
                path: "notice",
                children: [
                    { index: true, element: <AdminNoticeListPage /> },
                    { path: "create", element: <AdminNoticeCreatePage /> },
                    {
                        path: ":id",
                        children: [
                            { index: true, element: <AdminNoticeDetailPage /> },
                            { path: "update", element: <AdminNoticeUpdatePage /> },
                        ],
                    },
                ],
            },
        ],
    },
]);

export default router;
