import styled from "styled-components";

export const PostContainer = styled.div`
    width: 100%;
`;

export const PostPageHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 24px;
`;

export const PostTitle = styled.h2`
    font-size: 24px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 20px;

    small {
        font-size: 14px;
        font-weight: 400;
        color: ${props => props.theme.color.secondary};
    }
`;

export const PostInfo = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    color: ${props => props.theme.color.text.disabled};
    
    .left-info {
        display: flex;
        gap: 16px;
        align-items: center;
    }
    
    .right-info {
        display: flex;
        gap: 16px;
        align-items: center;
    }
`;

export const DetailContent = styled.div`
    font-size: 16px;
    line-height: 1.6;
    min-height: 100px;
    white-space: pre-wrap;  // 줄바꿈 문자 \ n 을 실제 줄바꿈으로 화면에 처리
`

export const DetailWrapper = styled.div`
    background-color: ${props => props.theme.color.background.paper};
    border-radius: 8px;
    border: 1px solid ${props => props.theme.color.divider};
    padding: 32px;
`;

export const DetailHeader = styled.div`
    margin-bottom: 24px;
    padding-bottom: 24px;
    border-bottom: 1px solid ${props => props.theme.color.divider};
`

export const FormWrapper = styled.form`
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px;
    background-color: ${props => props.theme.color.background.paper};
    border-radius: 8px;
    border: 1px solid ${props => props.theme.color.divider};
`;

export const FormDivider = styled.hr`
    border: none;
    border-top: 1px solid ${props => props.theme.color.divider};
`;

export const VoteSectionTitle = styled.h3`
    font-size: 18px;
    font-weight: 700;
    margin-bottom: -15px;
    display: flex;
    align-items: center;
    gap: 10px;

    small {
        font-size: 13px;
        font-weight: 400;
        color: ${props => props.theme.color.text.disabled};
    }
`;

export const VoteSectionDescription = styled.p`
    font-size: 14px;
    color: ${props => props.theme.color.secondary};
`;

export const VoteFieldsFlex = styled.div`
    display: flex;
    gap: 32px;
    width: 100%;
`;

export const BoardWrapper = styled.div`
    background-color: ${props => props.theme.color.background.paper};
    border: 1px solid ${props => props.theme.color.divider};
    border-radius: 8px;
    overflow: hidden;
`;

export const BoardTable = styled.table`
    width: 100%;
    border-collapse: collapse;

    thead {
        background-color: ${props => props.theme.color.background.default};
        border-bottom: 1px solid ${props => props.theme.color.divider};
    }

    tbody tr {
        border-bottom: 1px solid ${props => props.theme.color.divider};
        transition: all 0.2s;

        &:last-child {
            border-bottom: none;
        }

        &:hover {
            background-color: ${props => props.theme.color.background.default};
        }
    }
`;

export const BoardTh = styled.th<{ $width?: string }>`
    width: ${props => props.$width || "auto"};
    padding: 16px;
    font-size: 14px;
    font-weight: 600;
    color: ${props => props.theme.color.text.default};
    text-align: center;
`;

export const BoardTd = styled.td<{ $align?: "left" | "center" | "right" }>`
    padding: 16px;
    font-size: 15px;
    text-align: ${props => props.$align || "center"};

    &.title-cell {
        // 이 td 이면서, (and) title-cell라는 클래스가 적용되어져 있으면
        text-align: left;
    }
`;

export const BattleGround = styled.div`
    margin-top: 60px;
    padding: 32px;
    background-color: ${props => props.theme.color.background.default};
    border-radius: 12px;
    border: 1px solid ${props => props.theme.color.divider};
`;

export const BattleTitle = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 20px;
    font-weight: 800;
    margin-bottom: 32px;
`;

export const VoteSection = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    position: relative;
`;

export const VoteCard = styled.button<{ $color?: string}>`
    flex: 1;
    width: 100%;
    padding: 40px 20px;
    background-color: ${props => props.theme.color.background.paper};
    border: 2px solid transparent;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    color: ${props => props.theme.color.text.default};
    
    svg {
        color: ${props => props.$color};
    }
    
    h3 {
        font-size: 20px;
        font-weight: 700;
    }
    
    p {
        font-size: 14px;
        color: ${props => props.theme.color.text.disabled};
    }
`