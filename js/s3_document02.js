// 1. id로 선택: 단일 요소 반환 (없으면 null)
const title = document.getElementById("title");
console.log("getElementById:", title);

// 2. class로 선택: HTMLCollection 반환 (live 컬렉션)
const texts = document.getElementsByClassName("text");
console.log("getElementsByClassName:", texts);

// 3. 태그명으로 선택: HTMLCollection 반환 (live 컬렉션)
const items = document.getElementsByTagName("li");
console.log("getElementsByTagName:", items);

// 4. CSS 선택자로 첫 번째 요소 선택: 단일 요소 반환 (없으면 null)
const button = document.querySelector("#button");
console.log("querySelector:", button);

// 5. CSS 선택자로 모든 요소 선택: NodeList 반환 (정적 컬렉션)
const links = document.querySelectorAll("a.link, input[type='text']");
console.log("querySelectorAll:", links);

// 6. 부모/자식 관계로 선택
const list = document.getElementById("list");
console.log("자식 요소:", list.children);
console.log("첫 번째 자식:", list.firstElementChild);
