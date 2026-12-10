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

export const FormWrapper = styled.form`
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px;
    background-color: ${props => props.theme.color.background.paper};
    border-radius: 8px;
    border: 1px solid ${props => props.theme.color.divider};
`

export const FormDivider = styled.hr`
    border: none;
    border-top: 1px solid ${props => props.theme.color.divider};
`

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
        color: ${props => props.theme.color.text.disabled}
    }
`

export const VoteSectionDescription = styled.p`
    font-size: 14px;
    color: ${props => props.theme.color.secondary};
`

export const VoteFieldsFlex = styled.div`
    display: flex;
    gap: 32px;
    width: 100%;
`