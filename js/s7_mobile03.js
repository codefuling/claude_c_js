// 노엘마켓 모바일 로그인
// CSS 선택자로만 DOM 요소를 선택합니다.
const loginForm = document.querySelector(".login-form");
const inputId = document.querySelector(".input-id");
const inputPw = document.querySelector(".input-pw");
const formMessage = document.querySelector(".form-message");

// 빈 칸을 표시하고 안내 문구를 보여 줍니다.
function showError(input, message) {
    input.classList.add("is-error");
    input.focus();
    formMessage.textContent = message;
}

// 다시 입력하기 시작하면 빨간 테두리와 안내 문구를 지웁니다.
[inputId, inputPw].forEach(function (input) {
    input.addEventListener("input", function () {
        input.classList.remove("is-error");
        formMessage.textContent = "";
    });
});

// 로그인 버튼: 빈 칸이 없으면 메인으로 이동합니다. (서버 연결 전 임시 동작)
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (inputId.value.trim() === "") {
        showError(inputId, "아이디 또는 이메일을 입력하세요.");
        return;
    }
    if (inputPw.value === "") {
        showError(inputPw, "비밀번호를 입력하세요.");
        return;
    }

    location.href = "s7_mobile01.html";
});
