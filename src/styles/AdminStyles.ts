import styled from "styled-components";

export const AdminContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 100%;
`;

export const AdminPageHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
`;

export const AdminTitle = styled.h2`
    font-size: 24px;
    font-weight: 700;
`;

export const AdminForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 32px;
`

export const AdminButtonGroup = styled.div<{ $align: "left" | "right" | "center" }>`
    display: flex;
    gap: 12px;
    align-items: center;
    justify-content: ${props => props.$align === "right" ? "flex-end" : props.$align === "center" ? "center" : "flex-start"};
`