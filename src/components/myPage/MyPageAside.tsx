// 화면에 메뉴판을 구성하려고 함
// 메뉴판은 동일한 모양에 글자들과 링크만 달라짐
// 메뉴판을 구성하는 최소한의 요소들을 배열로 만들어서
// map을 돌려서 찍어내면 되겠다

import { FiLock, FiMessageSquare, FiUser, FiUserX } from "react-icons/fi";
import styled from "styled-components";
import { Link } from "react-router";

const myNaviList = [
    { path: "/mypage/update-user", label: "회원정보변경", icon: <FiUser size={18} /> },
    { path: "/mypage/update-password", label: "비밀번호수정", icon: <FiLock size={18} /> },
    { path: "/mypage/inquiry", label: "1:1 문의", icon: <FiMessageSquare size={18} /> },
    { path: "/mypage/withdraw", label: "회원탈퇴", icon: <FiUserX size={18} /> },
];

function MyPageAside() {
    return (
        <>
            <MyPageSidebar>
                <SidebarHeader>마이페이지</SidebarHeader>
                <SidebarMenu>
                    {myNaviList.map((item, index) => (
                        <MenuItem to={item.path} key={index}>
                            {item.icon}
                            {item.label}
                        </MenuItem>
                    ))}
                </SidebarMenu>
            </MyPageSidebar>
        </>
    );
}

export default MyPageAside;

const MyPageSidebar = styled.div`
    width: 240px;
    background-color: ${props => props.theme.color.background.paper};
    border: 1px solid ${props => props.theme.color.divider};
    display: flex;
    flex-direction: column;
`;

const SidebarHeader = styled.div`
    height: 64px;
    display: flex;
    align-items: center;
    padding: 0 24px;
    font-size: 20px;
    font-weight: 800;
    border-bottom: 1px solid ${props => props.theme.color.divider};
`;

const SidebarMenu = styled.div`
    display: flex;
    flex-direction: column;
    margin-bottom: 5px;
    gap: 4px;
    flex: 1;
`;

const MenuItem = styled(Link)`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 24px;
    font-size: 15px;
    font-weight: 500;
    transition: all 0.2s;

    &:hover {
        background-color: ${props => props.theme.color.background.default};
        color: ${props => props.theme.color.primary};
    }
`;
