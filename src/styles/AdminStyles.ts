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
    
    small {
        margin-left: 20px;
        font-size: 14px;
        font-weight: 400;
        color: ${props => props.theme.color.secondary};
    }
`;

export const AdminForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 32px;
`;

export const AdminButtonGroup = styled.div<{ $align?: "left" | "right" | "center" }>`
    display: flex;
    gap: 12px;
    align-items: center;
    margin: 16px 0 0;
    justify-content: ${props => (props.$align === "right" ? "flex-end" : props.$align === "center" ? "center" : "flex-start")};
`;

export const AdminLoadingText = styled.div`
    text-align: center;
    padding: 40px;
    color: ${props => props.theme.color.text.disabled};
`;

export const AdminTable = styled.table`
    width: 100%;
    border-collapse: collapse;
`;

export const AdminTh = styled.th<{ $width?: string }>`
    width: ${props => props.$width};
    text-align: left;
    padding: 12px 16px;
    background-color: ${props => props.theme.color.background.default};
    color: ${props => props.theme.color.text.disabled};
    font-size: 13px;
    font-weight: 600;
    border-bottom: 2px solid ${props => props.theme.color.divider};
`;

export const AdminTd = styled.td<{ $text?: "text" | "disabled" | "success"}>`
    padding: 16px;
    font-size: 14px;
    color: ${props =>
            props.$text === "success"
                    ? props.theme.color.success
                    : props.$text === "disabled"
                            ? props.theme.color.text.disabled
                            : props.theme.color.text.default};
    border-bottom: 1px solid ${props => props.theme.color.divider};
    vertical-align: middle;
`;
