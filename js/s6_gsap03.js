// 원본: GreenSock, Scrubbed Bento Gallery (https://codepen.io/GreenSock/pen/vYMzKZx)
gsap.registerPlugin(ScrollTrigger, Flip, EasePack);

// CSS 선택자로만 DOM 요소를 선택합니다.
const galleryWrap = document.querySelector(".gallery-wrap");
const gallery = document.querySelector(".gallery");
const galleryItems = document.querySelectorAll(".gallery-item");

// 만들어 둔 애니메이션을 한꺼번에 지우기 위해 보관합니다.
let galleryContext = null;

function createGalleryAnimation() {
    // 창 크기가 바뀌어 다시 만들 때는 이전 애니메이션부터 되돌립니다.
    if (galleryContext) {
        galleryContext.revert();
    }

    galleryContext = gsap.context(function () {
        // 1. 마지막 배치 클래스를 잠깐 붙여 크기와 위치를 기록하고 바로 뗍니다.
        //    화면에 그려지기 전에 끝나므로 눈에는 보이지 않습니다.
        gallery.classList.add("is-final");
        const finalState = Flip.getState(galleryItems);
        gallery.classList.remove("is-final");

        // 2. 지금 배치에서 기록해 둔 마지막 배치로 움직이는 애니메이션을 만듭니다.
        const flip = Flip.to(finalState, {
            simple: true, // 회전이나 기울기가 없으면 계산을 줄일 수 있습니다.
            ease: "expoScale(1, 5)", // 크게 확대될 때도 일정한 속도로 커져 보입니다.
        });

        // 3. 화면을 고정하고, 스크롤한 만큼 애니메이션을 진행합니다.
        gsap.timeline({
            scrollTrigger: {
                trigger: gallery,
                start: "center center",
                end: "+=100%", // 키우면 더 천천히 커집니다.
                scrub: true,
                pin: galleryWrap,
                // markers: true, // 주석을 풀면 시작과 끝 위치가 보입니다.
            },
        }).add(flip);

        // revert()를 부를 때 실행됩니다. Flip이 넣은 크기와 위치를 지웁니다.
        return function () {
            gsap.set(galleryItems, { clearProps: "all" });
        };
    });
}

createGalleryAnimation();

window.addEventListener("resize", createGalleryAnimation);
