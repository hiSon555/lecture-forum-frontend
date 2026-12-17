import styled from "styled-components";

export const ReplyContainer = styled.div`
    margin-top: 40px;
    padding-top: 30px;
    border-top: 2px solid ${props => props.theme.color.divider};
`;

export const ReplyTitle = styled.h3`
    display: flex;
    align-content: center;
    gap: 8px;
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 24px;
    
    svg {
        color: ${props => props.theme.color.secondary};
    }
    
    .count {
        color: ${props => props.theme.color.primary};
        font-size: 18px;
        margin-left: 4px;
    }
`

export const StyledReplyForm = styled.form`
    display: flex;
    gap: 12px;
    margin-bottom: 40px;
`