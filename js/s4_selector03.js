document.addEventListener("DOMContentLoaded", function () {
    const searchIcon = document.querySelector(".search");

    const searchPanel = document.createElement("div");
    searchPanel.className = "search-panel";
    searchPanel.innerHTML = `
        <div class="search-wrap">
            <button type="button" class="search-close">×</button>
            <div class="search-inner">
                <input type="text" class="search-input" placeholder="메뉴, 요금제 등을 검색해 보세요">
                <img class="search-icon" src="assets/s4_selector03/search.svg" alt="">
            </div>
            <div class="search-card">
                <section class="search-recent">
                    <div class="search-head">
                        <h3 class="search-title">최근 검색어</h3>
                        <span class="search-sub">자동저장 끄기</span>
                    </div>
                    <p class="search-empty">최근 검색한 내역이 없습니다.</p>
                </section>
                <section class="search-popular">
                    <div class="search-head">
                        <h3 class="search-title">인기 검색어</h3>
                        <span class="search-sub">2026.12.14 기준</span>
                    </div>
                    <ol class="search-rank-list">
                        <li class="search-rank-item"><span class="rank-no">1</span><span class="rank-word">로밍</span></li>
                        <li class="search-rank-item"><span class="rank-no">2</span><span class="rank-word">쿠폰</span></li>
                        <li class="search-rank-item"><span class="rank-no">3</span><span class="rank-word">유심</span></li>
                        <li class="search-rank-item"><span class="rank-no">4</span><span class="rank-word">이벤트</span></li>
                        <li class="search-rank-item"><span class="rank-no">5</span><span class="rank-word">꿀머니</span></li>
                    </ol>
                </section>
                <section class="search-recommend">
                    <div class="search-head">
                        <h3 class="search-title">추천 검색어</h3>
                    </div>
                    <ul class="search-tag-list">
                        <li class="search-tag">유심 신청</li>
                        <li class="search-tag">이벤트</li>
                        <li class="search-tag">나만의 요금제 찾기</li>
                        <li class="search-tag">친구추천</li>
                        <li class="search-tag">친구결합</li>
                    </ul>
                </section>
            </div>
            <a href="#" class="search-chatbot">
                <span class="chatbot-icon"></span>
                <span class="chatbot-text"><strong>챗봇</strong>에게 물어보세요!</span>
                <span class="chatbot-arrow">›</span>
            </a>
        </div>
    `;

    const searchDim = document.createElement("div");
    searchDim.className = "search-dim";

    document.body.appendChild(searchPanel);
    document.body.appendChild(searchDim);

    function openSearch() {
        searchPanel.classList.add("is-open");
        searchDim.classList.add("is-open");
        document.querySelector(".search-input").focus();
    }

    function closeSearch() {
        searchPanel.classList.remove("is-open");
        searchDim.classList.remove("is-open");
    }

    searchIcon.addEventListener("click", function () {
        if (searchPanel.classList.contains("is-open")) {
            closeSearch();
        } else {
            openSearch();
        }
    });

    document.querySelector(".search-close").addEventListener("click", closeSearch);
    searchDim.addEventListener("click", closeSearch);

    const chatbotButton = document.querySelector(".floating-chatbot");
    const chatbotPopup = document.querySelector(".chatbot-popup");
    const chatbotEnd = document.querySelector(".chatbot-end");

    chatbotButton.addEventListener("click", function (event) {
        event.preventDefault();
        chatbotPopup.classList.toggle("is-open");
    });

    chatbotEnd.addEventListener("click", function () {
        chatbotPopup.classList.remove("is-open");
    });

    const planData = [
        [
            { badges: [["badge-pink", "매월 5천원 쿠폰 + 이벤트 응모 꿀머니"]], provider: "우리WON 청년드림 71GB+", name: "11GB+일2GB+3Mbps", extra: "+20GB", meta: "LTE · 기본제공 · 기본제공", price: "0원" },
            { badges: [["badge-pink", "매월 5천원 쿠폰 + 이벤트 응모 꿀머니"]], provider: "우리WON 청년드림 15GB+", name: "15GB+1Mbps", extra: "+10GB", meta: "LTE · 기본제공 · 기본제공", price: "0원" },
            { badges: [["badge-yellow", "MZ전용"], ["badge-gray", "이벤트 응모 꿀머니 제공"]], provider: "우리WON 청년드림 5GB+", name: "5GB+1Mbps", meta: "LTE · 기본제공 · 기본제공", price: "0원" },
            { badges: [["badge-blue", "우리ONLY"], ["badge-green", "추천"]], provider: "우리WON LTE 데이터쉐어링", name: "데이터 쉐어링", meta: "LTE · 미제공 · 미제공", old: "0원", price: "0원" },
            { badges: [["badge-pink", "멤버십 매월 5천원 쿠폰"], ["badge-teal", "Npay 3만원"]], provider: "우리WON LTE 500MB/50분", name: "500MB", meta: "LTE · 50분 · 50건", old: "2,100원", price: "1,000원" }
        ],
        [
            { badges: [["badge-blue", "더블 데이터"]], provider: "우리WON 데이터쉐어링 10GB", name: "10GB+3Mbps", meta: "LTE · 기본제공 · 미제공", price: "1,000원" },
            { badges: [["badge-blue", "더블 데이터"]], provider: "우리WON 데이터쉐어링 20GB", name: "20GB+3Mbps", meta: "LTE · 기본제공 · 미제공", price: "1,500원" },
            { badges: [["badge-pink", "쉐어링 추천"]], provider: "우리WON 데이터쉐어링 30GB", name: "30GB+5Mbps", extra: "+5GB", meta: "LTE · 기본제공 · 기본제공", price: "2,000원" },
            { badges: [["badge-green", "추천"]], provider: "우리WON 데이터쉐어링 50GB", name: "50GB+5Mbps", meta: "LTE · 기본제공 · 기본제공", old: "3,000원", price: "2,500원" },
            { badges: [["badge-gray", "프리미엄"]], provider: "우리WON 데이터쉐어링 100GB", name: "100GB+10Mbps", meta: "LTE · 기본제공 · 기본제공", old: "4,000원", price: "3,500원" }
        ],
        [
            { badges: [["badge-yellow", "VIP 전용"]], provider: "우리WON VIP 클럽 프리미엄", name: "VIP 무제한", extra: "+30GB", meta: "5G · 기본제공 · 기본제공", price: "5,900원" },
            { badges: [["badge-yellow", "VIP 전용"]], provider: "우리WON VIP 클럽 스탠다드", name: "VIP 100GB", meta: "5G · 기본제공 · 기본제공", price: "4,900원" },
            { badges: [["badge-gray", "클럽 혜택"]], provider: "우리WON VIP 클럽 라이트", name: "VIP 50GB", meta: "LTE · 기본제공 · 기본제공", old: "3,900원", price: "3,300원" },
            { badges: [["badge-teal", "Npay 2만원"]], provider: "우리WON VIP 클럽 베이직", name: "VIP 30GB", meta: "LTE · 기본제공 · 미제공", price: "2,900원" },
            { badges: [["badge-green", "추천"]], provider: "우리WON VIP 클럽 시니어", name: "VIP 20GB", meta: "LTE · 기본제공 · 미제공", price: "2,200원" }
        ],
        [
            { badges: [["badge-pink", "멤버십 업 쿠폰"]], provider: "우리WON 멤버십 플러스", name: "멤버십 30GB", extra: "+10GB", meta: "LTE · 기본제공 · 기본제공", price: "2,500원" },
            { badges: [["badge-pink", "멤버십 업 쿠폰"]], provider: "우리WON 멤버십 스타트", name: "멤버십 15GB", meta: "LTE · 기본제공 · 기본제공", price: "1,500원" },
            { badges: [["badge-blue", "데이터업"]], provider: "우리WON 데이터업 프로", name: "데이터업 60GB", extra: "+20GB", meta: "5G · 기본제공 · 기본제공", old: "4,500원", price: "3,900원" },
            { badges: [["badge-teal", "Npay 1만원"]], provider: "우리WON 멤버십 베이직", name: "멤버십 8GB", meta: "LTE · 기본제공 · 미제공", price: "990원" },
            { badges: [["badge-gray", "한정 이벤트"]], provider: "우리WON 멤버십 특가", name: "특가 100GB", meta: "5G · 기본제공 · 기본제공", old: "6,000원", price: "4,900원" }
        ]
    ];

    const planTabs = document.querySelectorAll(".plan-tab");
    const planCard = document.querySelector(".plan-card");

    function renderPlanCard(tabIndex) {
        planCard.innerHTML = planData[tabIndex].map(function (item) {
            const badges = item.badges.map(function (badge) {
                return `<span class="plan-badge ${badge[0]}">${badge[1]}</span>`;
            }).join("");
            const extra = item.extra ? ` <span class="plan-extra">${item.extra}</span>` : "";
            const priceLabel = item.old
                ? `<s class="price-old">${item.old}</s> 월 `
                : "최종 혜택가(6개월) 월 ";

            return `
                <div class="plan-item">
                    <div class="plan-info">
                        <div class="plan-badges">${badges}</div>
                        <p class="plan-provider">${item.provider}</p>
                        <p class="plan-name">${item.name}${extra}</p>
                        <p class="plan-meta">${item.meta}</p>
                    </div>
                    <p class="plan-price">${priceLabel}<strong class="price-value">${item.price}</strong></p>
                </div>
            `;
        }).join("");
    }

    planTabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
            document.querySelector(".plan-tab.is-active").classList.remove("is-active");
            tab.classList.add("is-active");
            renderPlanCard(index);
        });
    });

    renderPlanCard(0);

    const bannerSwiper = new Swiper(".banner-swiper", {
        loop: true,
        spaceBetween: 20,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        },
        pagination: {
            el: ".banner-pagination",
            type: "fraction"
        },
        navigation: {
            nextEl: ".banner-next",
            prevEl: ".banner-prev"
        }
    });

    const autoplayToggle = document.querySelector(".banner-autoplay-toggle");

    autoplayToggle.addEventListener("click", function () {
        if (bannerSwiper.autoplay.running) {
            bannerSwiper.autoplay.stop();
            autoplayToggle.classList.add("is-paused");
        } else {
            bannerSwiper.autoplay.start();
            autoplayToggle.classList.remove("is-paused");
        }
    });

    new Swiper(".review-swiper", {
        navigation: {
            nextEl: ".review-next",
            prevEl: ".review-prev"
        },
        pagination: {
            el: ".review-dots",
            clickable: false,
            bulletClass: "review-dot",
            bulletActiveClass: "is-active"
        }
    });
});
