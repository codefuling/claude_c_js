// CSS 선택자로만 DOM 요소를 선택합니다.
const sendBtn = document.querySelector(".send-btn");
const foodItems = document.querySelectorAll(".food-item");

// console.log("sendBtn", sendBtn)
// sendBtn["innerText"]
// console.log(sendBtn.innerText)

console.log(foodItems[0]["innerText"])
foodItems[0]["innerText"] = "된장찌개"

// 1번째 방법(html을 변경하기)
console.log(foodItems[3].className)
foodItems[3].className = "food-item red"

// 2번째 방법(css을 변경하기)
console.log(foodItems[3])
foodItems[3].style.color = "purple"

// 비빔밥(두 번째 li)만 선택해서 style로 직접 변경합니다.
const bibimbap = document.querySelector(".food-list .food-item:nth-child(2)");
bibimbap.style.color = "orange";
bibimbap.style.fontSize = "20px";