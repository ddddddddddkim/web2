import { useContext } from "react";
import ThemeContext from "./ThemeContext";

const menus = [
    {
        icon: "☕",
        name: "아메리카노",
        description: "고소한 원두의 풍미를 담은 깔끔한 커피",
        price: "4,500원",
    },
    {
        icon: "🥛",
        name: "바닐라 라떼",
        description: "부드러운 우유와 달콤한 바닐라의 조화",
        price: "5,500원",
    },
    {
        icon: "🥐",
        name: "버터 크루아상",
        description: "매일 아침 구워내는 바삭한 버터 크루아상",
        price: "3,800원",
    },
];

function MainContent() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div className={`cafe-page ${theme}`}>
            <header className="header">
                <a href="#home" className="logo">
                    DAILY<span> COFFEE</span>
                </a>

                <nav className="nav" aria-label="메인 메뉴">
                    <a href="#menu">메뉴</a>
                    <a href="#about">소개</a>
                    <a href="#visit">매장 안내</a>
                </nav>

                <button
                    type="button"
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={theme === "light" ? "다크 모드로 변경" : "라이트 모드로 변경"}
                >
                    {theme === "light" ? "🌙 다크 모드" : "☀️ 라이트 모드"}
                </button>
            </header>

            <main>
                <section id="home" className="hero">
                    <div className="hero-text">
                        <p className="eyebrow">A LITTLE BREAK, A BETTER DAY</p>
                        <h1>
                            당신의 하루에
                            <br />
                            따뜻한 한 잔.
                        </h1>
                        <p className="hero-description">
                            갓 내린 커피의 향과 편안한 공간.
                            <br />
                            데일리 커피에서 나만의 여유를 만나보세요.
                        </p>

                        <div className="hero-actions">
                            <a href="#menu" className="button primary">
                                메뉴 살펴보기 ↗
                            </a>
                            <a href="#visit" className="button secondary">
                                매장 안내
                            </a>
                        </div>

                        <p className="hero-note">매일 신선하게, 언제나 정성스럽게.</p>
                    </div>

                    <div className="hero-art" role="img" aria-label="따뜻한 커피 한 잔">
                        <span className="art-label">YOUR DAILY MOMENT</span>
                        <div className="coffee-circle">
                            <span className="coffee-emoji">☕</span>
                        </div>
                        <div className="coffee-caption">
                            <span>오늘의 작은 행복</span>
                            <strong>Fresh coffee, fresh start.</strong>
                        </div>
                    </div>
                </section>

                <section id="menu" className="section menu-section">
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">OUR FAVORITES</p>
                            <h2>매일 찾게 되는 맛</h2>
                        </div>
                        <p>데일리 커피의 인기 메뉴를 만나보세요.</p>
                    </div>

                    <div className="menu-grid">
                        {menus.map((menu, index) => (
                            <article className="menu-card" key={menu.name}>
                                <div className={`menu-image menu-image-${index}`}>
                                    <span aria-hidden="true">{menu.icon}</span>
                                    {index === 0 && <span className="badge">BEST</span>}
                                </div>
                                <div className="menu-info">
                                    <h3>{menu.name}</h3>
                                    <p>{menu.description}</p>
                                    <strong>{menu.price}</strong>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="about" className="about-section">
                    <div>
                        <p className="eyebrow">OUR STORY</p>
                        <h2>
                            좋은 커피는,
                            <br />
                            좋은 하루의 시작이니까.
                        </h2>
                    </div>
                    <div className="about-copy">
                        <p>
                            데일리 커피는 일상 속 작은 쉼표가 되고 싶습니다.
                            정성껏 고른 원두와 매일 구워내는 베이커리,
                            그리고 편히 머물 수 있는 자리를 준비합니다.
                        </p>
                        <p>
                            바쁜 출근길에도, 느긋한 주말 오후에도
                            당신의 하루와 함께하겠습니다.
                        </p>
                    </div>
                </section>

                <section id="visit" className="section visit-section">
                    <p className="eyebrow">COME SAY HELLO</p>
                    <h2>잠시 쉬어가세요</h2>
                    <p className="visit-description">
                        커피 한 잔의 여유가 필요한 순간, 데일리 커피.
                    </p>

                    <div className="visit-grid">
                        <div>
                            <span className="visit-label">영업시간</span>
                            <strong>매일 09:00 – 21:00</strong>
                            <p>라스트 오더 20:30</p>
                        </div>
                        <div>
                            <span className="visit-label">매장 위치</span>
                            <strong>서울시 데일리로 12, 1층</strong>
                            <p>예시 주소입니다.</p>
                        </div>
                        <div>
                            <span className="visit-label">공간 안내</span>
                            <strong>편안하게 머무는 공간</strong>
                            <p>무료 Wi-Fi · 콘센트 · 포장 가능</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <a href="#home" className="logo">
                    DAILY<span> COFFEE</span>
                </a>
                <p>© DAILY COFFEE. 학습용으로 제작한 가상 카페입니다.</p>
                <a href="#home" className="back-top">맨 위로 ↑</a>
            </footer>
        </div>
    );
}

export default MainContent;