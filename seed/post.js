// Post(글)에 대해서 등록을 시킬 seed 파일

import { ADMIN_TOKEN, BASE_URL } from "./config.js";

const POST_CREATE_URL = BASE_URL + "/post";

// mock : 모형
const mockPostList = [
    {
        title: "탕수육 먹을 때 소스는?",
        option1Text: "처먹어라",
        option2Text: "돌았나",
    },
    {
        title: "얼죽아?",
        option1Text: "얼죽아",
        option2Text: "따아",
    },
    {
        title: "붕어빵 어디부터 먹지?",
        option1Text: "머리",
        option2Text: "꼬리",
    },
    {
        title: "평생 하나만 먹는 다면?",
        option1Text: "한식",
        option2Text: "양식",
    },
];

// 사용자 생성을 만들 때에는, 그냥 API를 통해 바로 사용자 정보를 집어넣어서 요청만 했으면 되는데,
// 글 생성이라는 API를 요청을 하기 위해서는 글에 대한 정보(title, content 등) 뿐만 아니라 categoryId도 필요해짐
// 물론, categoryId를 수동으로 집어넣어서 요청할 수도 있지만
// seed 작업은 등록된 모든 카테고리에 글을 자동 등록하는 거니까,
// category 목록 조회 API를 통해 읽어들여서 자동으로 모든 카테고리에 글이 등록될 수 있도록 처리

// 1파트 : 카테고리 목록을 불러오는 기능
// 2파트 : 카테고리 ID를 받아서 글을 등록하는 기능
// 3파트 : 1파트와 2파트를 묶어서 실행하는 메인 함수

// 글쓰기 로직 특성 상,
// 작성자는 이 요청을 보낸 토큰 사용자로 모두 저장될 것임
// FE에서 seeding 작업은 BE(API)를 통해서만 할 수 있고,
// BE가 제공한 규칙 내에서만 사용할 수 있음

// BE가 사용자를 알아보는 수단은 '토큰', 토큰을 교체해가며 BE에게 요청을 해야만 작성자를 바꿀 수 있음
// 토큰은 '로그인'할 때 만들어지므로, 결국 'ID' 와 'Password' 를 집어넣어서 로그인 요청을 해야만 토큰

// =====> FE에서의 게시글 시딩은 한 사람 명의로 밖에는 할 수 없다

const CATEGORY_LIST_URL = BASE_URL + "/category";

async function fetchCategories() {
    try {
        // axios는 실패하면 BE에서 실패코드 (400번대, 500번대) 를 주면 바로 catch로 가지만
        // fetch는 BE에서 실패코드로 주더라도, 이건 '통신 성공'이라고 생각하여 catch로 가지 않음
        const response = await fetch(CATEGORY_LIST_URL);
        if (!response.ok) throw new Error("카테고리 목록 로드 실패");
        const result = await response.json();
        return result.data; // Category[]
    } catch (err) {
        return [];
    }
}

async function generatePost(count, categoryId) {
    for (let i = 0; i < count; i++) {
        try {
            // 글을 등록할 떄, 준비된 mockPostList에서 랜덤으로 골라서 글이 써지도록 할 것임
            // Math.random() => 0이상 1 미만의 랜덤한 실수 반환

            // mockPostList.length가 6이라면 인덱스번호는 0부터 5까지만 가능한 상황
            const topic = mockPostList[Math.floor((Math.random() * mockPostList.length))];

            // 더미 데이터를 만들고
            const dummyData = {
                title: topic.title,
                content: "이 게시글은 시스템 검증을 위해 생성된 자동화 테스트 글입니다.",
                categoryId,
                option1Text: topic.option1Text,
                option2Text: topic.option2Text,
            };

            // 글 등록 API에 전송
            const response = await fetch(POST_CREATE_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${ADMIN_TOKEN}`,
                },
                body: JSON.stringify(dummyData),
            })
            if (!response.ok) {
                console.log(response);
                console.error(`[${i + 1}/${count}] 카테고리ID(${categoryId}) 생성 실패`);
            } else {
                console.error(`[${i + 1}/${count}] 카테고리ID(${categoryId}) 생성 성공`);
            }
        } catch (err) {
            console.error(err);
        }
    }
}


async function runSeeder(count) {
    const categories = await fetchCategories();
    if(!categories || categories.length === 0) {
        console.log("카테고리 데이터를 불러오지 못 했습니다. 시드 작업을 중단합니다.");
        return;
    }

    for (const category of categories) {
        console.log(`카테고리ID(${category.id})에 대한 게시글 생성 작업을 시작합니다.`);
        await generatePost(count, category.id);
    }
}

runSeeder().then()