import styled from "styled-components";
import { Link, useLocation } from "react-router";
import { IoMdChatbubbles } from "react-icons/io";
import Button from "../../common/button/Button.tsx";
import { IoMoon, IoSunny } from "react-icons/io5";
import { useThemeStore } from "../../../stores/themeStore.ts";
import { useAuthStore } from "../../../stores/authStore.ts";
import { RoleType } from "../../../types/user.type.ts";
import { FiSettings, FiUser } from "react-icons/fi";
import categoryApi from "../../../api/user/categoryApi.ts";
import { useEffect, useState } from "react";
import type { Category } from "../../../types/category.type.ts";

const HeaderContainer = styled.header`
    width: 100%;
    height: 64px;
    background-color: ${props => props.theme.color.background.paper};
    border-bottom: 1px solid ${props => props.theme.color.divider};
`;

const HeaderInner = styled.div`
    width: 100%;
    max-width: 1000px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 auto;
    height: 64px;
`;

const Logo = styled(Link)`
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 24px;
    font-weight: 800;
    margin-right: 60px;
    color: ${props => props.theme.color.primary};
`;

const Nav = styled.nav`
    display: flex;
    align-content: center;
    gap: 40px;
    flex: 1;
`;

const NavItem = styled(Link)<{ $isActive: boolean}>`
    font-size: 16px;
    font-weight: 600;
    color: ${props => props.$isActive ? props.theme.color.primary : props.theme.color.text.default};
    transition: all 0.2s;

    &:hover {
        color: ${props => props.theme.color.primary};
    }
`;

const NavGroup = styled.nav`
    display: flex;
    align-items: center;
    gap: 16px;
`;

function MainHeader() {
    const { theme, onChangeTheme } = useThemeStore();
    const { isLoggedIn, user, logout } = useAuthStore();
    const location = useLocation();

    const [list, setList] = useState<Category[]>([]);
    // 지금까지 했었던 loading state는 필수적으로 처리해야되는 건 아님
    // 사용자에게 '불러오는 중'을 알리기 위해서 있었던 state

    useEffect(() => {
        const loadList = async () => {
            try {
                const result = await categoryApi.fetchCategoryList();
                setList(result);
            } catch (err) {
                console.log(err);
            }
        };

        loadList().then();
    }, []);

    return (
        <HeaderContainer>
            <HeaderInner>
                <Logo to={"/"}>
                    <IoMdChatbubbles size={28} />
                    토론대난투
                </Logo>

                <Nav>
                    {list.map(item => {
                        const path = `/category/${item.id}`;
                        const isActive = location.pathname === path;

                        return (
                            <NavItem key={item.id} to={path} $isActive={isActive}>
                                {item.name}
                            </NavItem>
                        );
                    })}
                </Nav>

                <NavGroup>
                    <Button color={"primary"} variant={"text"} as={Link} to={"notice"}>
                        공지사항
                    </Button>
                    <Button
                        color={theme === "light" ? "warning" : "info"}
                        variant={"icon"}
                        onClick={onChangeTheme}>
                        {theme === "light" ? <IoSunny size={20} /> : <IoMoon size={20} />}
                    </Button>
                    {isLoggedIn && user ? (
                        <>
                            <Button
                                color={"primary"}
                                variant={"icon"}
                                as={Link}
                                to={"/mypage/update-user"}>
                                <FiUser size={20} />
                            </Button>
                            {user.role === RoleType.ADMIN && (
                                <Button color={"primary"} variant={"icon"} as={Link} to={"/admin"}>
                                    <FiSettings size={20} />
                                </Button>
                            )}
                            <Button color={"error"} variant={"contained"} onClick={logout}>
                                로그아웃
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button as={Link} to={"auth/signin"} color={"success"} variant={"text"}>
                                로그인
                            </Button>
                            <Button
                                as={Link}
                                to={"auth/signup"}
                                color={"primary"}
                                variant={"contained"}>
                                회원가입
                            </Button>
                        </>
                    )}
                </NavGroup>
            </HeaderInner>
        </HeaderContainer>
    );
}

export default MainHeader;
