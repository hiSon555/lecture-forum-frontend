import styled from "styled-components";
import MyPageAside from "../myPage/MyPageAside.tsx";
import { Outlet } from "react-router";

function MyPageLayout() {
    return (
        <MyPageContainer>
            <div>
                <MyPageAside />
            </div>
            <ContentArea>
                <Outlet />
            </ContentArea>
        </MyPageContainer>
    );
}

export default MyPageLayout;

const MyPageContainer = styled.div`
    display: flex;
    gap: 30px;
`;

const ContentArea = styled.div`
    flex: 1;
    display: flex;
    
`;