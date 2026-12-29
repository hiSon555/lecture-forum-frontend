import styled from "styled-components";
import { Link, useLocation } from "react-router";
import { FiBell, FiGrid, FiHome, FiMessageSquare, FiUser } from "react-icons/fi";

const AdminSidebar = styled.aside`
    width: 260px;
    background-color: ${props => props.theme.color.background.paper};
    border-right: 1px solid ${props => props.theme.color.divider};
    display: flex;
    flex-direction: column;
`;

const SidebarHeader = styled(Link)`
    height: 64px;
    display: flex;
    align-items: center;
    padding: 0 24px;
    font-size: 20px;
    font-weight: 800;
    color: ${props => props.theme.color.primary};
    border-bottom: 1px solid ${props => props.theme.color.divider};
`;

const SidebarMenu = styled.nav`
    display: flex;
    flex-direction: column;
    padding: 16px 0;
    gap: 8px;
`;

const MenuItem = styled(Link)<{ $isActive: boolean}>`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 24px;
    font-size: 15px;
    font-weight: 500;
    color: ${props => props.$isActive ? props.theme.color.primary : props.theme.color.text.default};
    background-color: ${props => props.$isActive ? `${props.theme.color.primary}15` : "transparent"};
    transition: all 0.2s;

    &:hover {
        background-color: ${props => props.theme.color.background.default};
        color: ${props => props.theme.color.primary};
    }
`;

function AdminAside() {
    const adminNavList = [
        { path: "/admin/category", label: "카테고리 관리", icon: <FiGrid size={18} /> },
        { path: "/admin/user", label: "유저 관리", icon: <FiUser size={18} /> },
        { path: "/admin/notice", label: "공지사항 관리", icon: <FiBell size={18} /> },
        { path: "/admin/inquiry", label: "1:1 문의 관리", icon: <FiMessageSquare size={18} /> },
        { path: "/", label: "서비스로 돌아가기", icon: <FiHome size={18} /> },
    ];

    const location = useLocation();

    return (
        <AdminSidebar>
            <SidebarHeader to={"/admin"}>관리자 센터</SidebarHeader>
            <SidebarMenu>
                {adminNavList.map((item, i) => {
                    const isActive = item.path !== "/" && location.pathname.startsWith(item.path);

                    return (
                        <MenuItem to={item.path} key={i} $isActive={isActive}>
                            {item.icon}
                            {item.label}
                        </MenuItem>
                    );
                })}
            </SidebarMenu>
        </AdminSidebar>
    );
}

export default AdminAside;
