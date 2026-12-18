// 와디즈(https://www.wadiz.io/web/main) 상단 카테고리 메뉴의 이미지와 제목 목록
const categories = [
    { title: "올해의어워즈", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2024:05:13:df2bbe91-50ce-4959-b3b8-75be7c160dae.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "조선채소요리", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:12:04:866b76e3-03e5-4101-a94f-e77aa7f20c2a.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "기프트위크", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:11:30:7bba35b6-2c90-4713-a3e4-f652512c76cb.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "100일굿즈", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:11:20:6488b4ea-74d9-49bd-b2d8-7cdac71e618f.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "1등 광채밤", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:12:07:d67b43fb-6bb9-4058-9256-5316133ab328.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "독일칼세트", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:11:27:5a893e64-aa62-47ce-9112-852eca2610c4.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "시즌한정", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:11:30:3163dd98-78a6-4de7-add2-e4e0d848f7c2.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "쿠폰ZIP", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:09:23:5fc7cd1d-b527-45aa-b790-b08e37d8f933.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "프롬산타", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:11:30:bd2f5193-c5d9-4882-8bc3-00946e0d9ee1.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "스몰비즈마켓", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:09:07:03cfd494-4fa7-4cb0-a43f-c0d595f9bd89.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "펀딩체험단", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:09:17:bdfae17b-0d5d-414c-84ff-e6c89ce26c61.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "마감임박", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:06:10:c2b2b86c-80e0-432a-b12a-e9691bb123e8.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" },
    { title: "메이커센터", img: "https://cdn-funding-public.wadiz.io/main/quickmenu/2026:06:10:498a257e-9649-402d-8561-02434344d8bd.png/wadiz/autorotate/on/resize/168/format/webp/quality/80/" }
];

// CSS 선택자로 목록 컨테이너를 선택합니다.
const categoryList = document.querySelector(".category-list");

// 페이지 기본 스타일을 JS로 적용합니다.
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.minHeight = "100vh";
document.body.style.margin = "0";
document.body.style.fontFamily = "\"Malgun Gothic\", sans-serif";
document.body.style.backgroundColor = "#f5f5f5";

// 목록 스타일: flex row 배치
categoryList.style.display = "flex";
categoryList.style.flexDirection = "row";
categoryList.style.flexWrap = "nowrap";
categoryList.style.overflowX = "auto";
categoryList.style.justifyContent = "center";
categoryList.style.gap = "24px";
categoryList.style.maxWidth = "960px";
categoryList.style.margin = "0";
categoryList.style.padding = "32px";
categoryList.style.listStyle = "none";
categoryList.style.backgroundColor = "#ffffff";
categoryList.style.borderRadius = "8px";

categories.forEach((category) => {
    // 항목(li): 상단 이미지, 하단 제목을 세로로 배치
    const item = document.createElement("li");
    item.style.display = "flex";
    item.style.flexDirection = "column";
    item.style.alignItems = "center";
    item.style.gap = "8px";
    item.style.width = "96px";
    item.style.flexShrink = "0";

    // 상단: 원형 이미지
    const img = document.createElement("img");
    img.src = category.img;
    img.alt = category.title;
    img.style.width = "72px";
    img.style.height = "72px";
    img.style.borderRadius = "50%";
    img.style.objectFit = "cover";
    img.style.border = "1px solid #e0e0e0";

    // 하단: 카테고리 제목
    const title = document.createElement("span");
    title.textContent = category.title;
    title.style.fontSize = "14px";
    title.style.color = "#333333";
    title.style.textAlign = "center";

    item.appendChild(img);
    item.appendChild(title);
    categoryList.appendChild(item);
});
