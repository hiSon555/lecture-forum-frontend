import styled from "styled-components";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type Props = {
    currentPage: number; // 지금 현재 page 번호
    totalPage: number; // 전체 페이지 수
    onPageChange: (page: number) => void; // 버튼을 눌렀을 때, 발동해야 되는 함수
    maxVisiblePages?: number; // 화면에 몇 개 버튼을 배치할지
    small?: boolean;
};

function Pagination({ currentPage, totalPage, onPageChange, maxVisiblePages = 5, small }: Props) {
    if (totalPage <= 1) {
        return null;
    }
    if (small === undefined) {
        small = true;
    }

    // 현재 페이지가 속한 블록 구하기 => 블록의 시작점을 구해야 함
    // 1. 지금 위치한 페이지의 블록 번호
    const currentBlock = Math.ceil(currentPage / maxVisiblePages);
    // 13번 페이지를 보고 있는데, maxVisiblePage가 5라고 했다면
    // 13 / 5 의 값 올림 = 3
    const startPage = (currentBlock - 1) * maxVisiblePages + 1;
    const endPage = Math.min(startPage + maxVisiblePages - 1, totalPage);

    const pageNumber = [];
    for (let i = startPage; i <= endPage; i++) {
        pageNumber.push(i);
    }

    return (
        <PaginationContainer>
            {/*
                button의 onClick이라는 속성은 () => {}, 매개변수가 없는 함수만 바로 받아줄 수 있음
                우리가 만든 onPageChange 함수는 매개변수에 page: number만 받게끔 만들어져 있음
                규칙에 맞게 () => {} 를 넣은 다음, 이 함수가 onPageChange(currentPage - 1) 를 실행하도록 함
            */}
            <ArrowButton
                disabled={currentPage === 1}
                onClick={() => {
                    onPageChange(currentPage - 1);
                }}
                $small={small}>
                <FiChevronLeft size={18} />
            </ArrowButton>
            {pageNumber.map(item => (
                // item = page 숫자
                <PageNumButton
                    key={item}
                    $isActive={currentPage === item}
                    onClick={() => {
                        onPageChange(item);
                    }}
                    $small={small}>
                    {item}
                </PageNumButton>
            ))}
            <ArrowButton
                disabled={currentPage === totalPage}
                onClick={() => {
                    onPageChange(currentPage + 1);
                }}
                $small={small}>
                <FiChevronRight size={18} />
            </ArrowButton>
        </PaginationContainer>
    );
}

export default Pagination;

const PaginationContainer = styled.nav`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    margin-top: 32px;
`;

const PageNumButton = styled.button<{ $isActive: boolean; $small: boolean }>`
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: ${props => (props.$small ? "24px" : "36px")};
    height: ${props => (props.$small ? "24px" : "36px")};
    padding: 0 6px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.1s;
    border: ${props => (props.$isActive ? props.theme.color.primary : props.theme.color.divider)};
    background: ${props => (props.$isActive ? props.theme.color.primary : props.theme.color.background.paper)};
    color: ${props => (props.$isActive ? props.theme.color.background.paper : props.theme.color.text.default)};
    
    &:hover {
        ${props =>
            !props.$isActive &&
            `
        background-color: ${props.theme.color.background.default};
        color: ${props.theme.color.primary};`}
    `;

const ArrowButton = styled.button<{ $small: boolean }>`
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: ${props => (props.$small ? "24px" : "36px")};
    height: ${props => (props.$small ? "24px" : "36px")};
    padding: 0 6px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.1s;
    border: 1px solid ${props => props.theme.color.divider};
    background-color: ${props => props.theme.color.background.paper};
    color: ${props => props.theme.color.text.default};

    &:hover {
        background-color: ${props => props.theme.color.background.default};
        color: ${props => props.theme.color.primary};
    }
    &:disabled {
        color: ${props => props.theme.color.text.disabled};
        background-color: ${props => props.theme.color.background.paper};
        border-color: ${props => props.theme.color.divider};
        cursor: not-allowed;
        opacity: 0.6;
    }
`;
