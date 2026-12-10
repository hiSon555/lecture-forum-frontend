import styled from "styled-components";

const TextArea = styled.textarea<{ $errorMessage?: string }>`
    width: 100%;
    padding: 12px 16px;
    background-color: ${props => props.theme.color.background.default};
    border: 1px solid
        ${props => (props.$errorMessage ? props.theme.color.error : props.theme.color.divider)};
    border-radius: 8px;
    font-size: 15px;
    color: ${props => props.theme.color.text.default};
    transition: all 0.5s;
    min-height: 300px;
    resize: vertical;   // 세로(vertical) 방향에 대한 크기 변경(resize)을 허용함

    &::placeholder {
        color: ${props => props.theme.color.text.disabled};
    }

    &:focus {
        border-color: ${props => props.theme.color.primary};
    }
`;

export default TextArea;