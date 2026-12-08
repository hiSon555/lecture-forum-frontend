import type { ReactNode } from "react";
import styled from "styled-components";

// 컴포넌트를 따로 빼 낸다는 건,
// Props를 통해 내가 원하는 조건의 다른 모양을 뽑아낼 수 있기 때문
type Props = {
    children: ReactNode;
    padding?: string;
};

function Card({ children, padding = "32px" }: Props) {
    return(
    <StyledCard $padding={padding}>
        {children}
    </StyledCard>
)
}

export default Card;

const StyledCard = styled.div<{ $padding?: string }>`
    background-color: ${props => props.theme.color.background.paper};
    border: 1px solid ${props => props.theme.color.divider};
    border-radius: 12px;
    padding: ${props => props.$padding};
`;
