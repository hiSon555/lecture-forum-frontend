import styled from "styled-components";

export const ReplyContainer = styled.div`
    margin-top: 20px;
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
`

export const ReplyList = styled.div`
    display: flex;
    flex-direction: column;
`;

export const EmptyMessage = styled.div`
    width: 100%;
    padding: 40px 0;
    color: ${props => props.theme.color.text.disabled};
    font-size: 15px;
`

export const StyledReplyItem = styled.div`
    padding: 24px 0;
    border-bottom: 1px solid ${props => props.theme.color.divider};
    
    &:last-child {
        border-bottom: none;
    }
`

export const ReplyHeader = styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;
    
    .author-info {
        display: flex;
        align-items: center;
        gap: 12px;
        
        strong {
            font-size: 15px;
        }
        
        .date {
            font-size: 13px;
            color: ${props => props.theme.color.text.disabled}
        }
    }
`;

export const ReplyContent = styled.div`
    font-size: 15px;
    line-height: 1.5;
    white-space: pre-wrap;
    word-break: break-word;
`;

export const ReplyCount = styled.span`
    color: ${props => props.theme.color.text.disabled};
    font-size: 12px;
`;