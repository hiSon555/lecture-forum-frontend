import styled from "styled-components";

type Props = {
    currentPage: number;    // 지금 현재 page 번호
    totalPage: number;      // 전체 페이지 수
    onPageChange: (page: number) => void;   // 버튼을 눌렀을 때, 발동해야 되는 함수
    maxVisiblePages?: number;   // 화면에 몇 개 버튼을 배치할지
}

function Pagination({
    currentPage,
    totalPage,
    onPageChange,
    maxVisiblePages = 5,
                    }: Props) {
    if (totalPage <= 1) {
        return null;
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

    return (<PaginationContainer>
        {pageNumber.map(item => (
            <PageNumButton key={item}>{item}</PageNumButton>
        ))}
    </PaginationContainer>)
}

export default Pagination;

const PaginationContainer = styled.nav`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    margin-top: 32px;
    `;

const PageNumButton = styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 36px;
    height: 36px;
    padding: 0 6px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s;
    
    &:hover {
        
    }
    `;