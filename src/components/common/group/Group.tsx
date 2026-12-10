import styled from "styled-components";

export const Group = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const Label = styled.label`
    font-size: 14px;
    font-weight: 800;
    color: ${props => props.theme.color.text.default};
`;

export const ErrorMessage = styled.span`
    font-size: 13px;
    color: ${props => props.theme.color.error};
    font-weight: 500;
`;
