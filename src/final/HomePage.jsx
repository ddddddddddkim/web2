import { ArrowIcon, CafeImage, MenuCard } from "./components";
import { menuItems } from "./menuData";

export default function HomePage() {
  const featured = ["americano", "vanilla-latte", "cheesecake"].map((id) =>
    menuItems.find((item) => item.id === id),
  );
  return (
    <>
      <section className="hero container" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="tiny-line" /> YOUR LITTLE PAUSE IN ITAEWON
          </p>
          <h1 id="home-title">
            A Cup of Warmth
            <br />
            <em>in Itaewon</em>
          </h1>
          <p className="hero-subtitle">
            이태원의 작은 골목,
            <br />
            따뜻한 커피 한 잔이 기다리는 곳.
          </p>
          <p className="hero-description">
            정성껏 내린 커피와 직접 만든 디저트.
            <br />
            바쁜 하루에 잠깐의 여유를 더해 보세요.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#/menu">
              메뉴 둘러보기 <ArrowIcon />
            </a>
            <a className="text-link" href="#/contact">
              찾아오시는 길 <ArrowIcon diagonal />
            </a>
          </div>
          <div className="hero-bottom">
            <span className="hero-dot" /> FRESHLY ROASTED, THOUGHTFULLY BREWED
          </div>
        </div>
        <div className="hero-visual">
          <CafeImage
            photo="photo-1495474472287-4d71bcdd2085"
            alt="커피잔과 원두로 채워진 따뜻한 커피 테이블"
            className="hero-photo"
            priority
            width={1200}
          />
          <div className="hero-image-note">
            <span>
              GOOD COFFEE.
              <br />
              BETTER MOMENTS.
            </span>
            <span>01 / DH BREW</span>
          </div>
        </div>
      </section>
      <div className="values-strip">
        <div className="container">
          <span>매일 정성껏 로스팅한 원두</span>
          <span className="strip-star" aria-hidden="true">
            ✳
          </span>
          <span>매장에서 직접 만드는 디저트</span>
          <span className="strip-star" aria-hidden="true">
            ✳
          </span>
          <span>당신의 일상에 작은 쉼표</span>
        </div>
      </div>
      <section className="section container" aria-labelledby="best-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR EVERYDAY FAVORITES</p>
            <h2 id="best-title">
              A little happiness,
              <br />
              <em>one sip at a time.</em>
            </h2>
            <p className="section-description">
              DH BREW에서 가장 사랑받는 메뉴를 만나보세요.
            </p>
          </div>
          <a className="text-link" href="#/menu">
            전체 메뉴 보기 <ArrowIcon />
          </a>
        </div>
        <div className="menu-grid featured-grid">
          {featured.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>
      <section className="story-section" aria-labelledby="story-title">
        <div className="container story-grid">
          <div className="story-visual">
            <CafeImage
              photo="photo-1507133750040-4a8f57021571"
              alt="따뜻한 빛이 들어오는 카페 공간"
            />
            <span className="image-caption">A SPACE TO SLOW DOWN.</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow">OUR STORY</p>
            <h2 id="story-title">
              작은 커피숍에서
              <br />
              시작되는 따뜻한 시간.
            </h2>
            <p>
              DH BREW는 2026년 봄, 이태원의 한적한 골목에서 시작되었습니다. 매일
              직접 로스팅한 원두로 정성껏 내린 커피와 홈메이드 디저트를 함께
              나눕니다.
            </p>
            <p>
              혼자 책을 읽는 오후에도, 좋아하는 사람과 마주 앉은 순간에도. 바쁜
              일상 속 잠시 쉬어갈 수 있는 편안한 공간이 되고 싶습니다.
            </p>
            <span className="story-signature">With warmth, DH BREW</span>
          </div>
        </div>
      </section>
      <section
        className="visit-section container"
        aria-labelledby="visit-title"
      >
        <p className="eyebrow">WE SAVED YOU A SEAT</p>
        <h2 id="visit-title">오늘도, 이곳에서 만나요.</h2>
        <p>
          서울 용산구 이태원로 23길 12, 1층
          <br />
          화–일 10:00–22:00 · 라스트오더 21:30 · 월요일 휴무
        </p>
        <a className="button button-outline" href="#/contact">
          방문 안내 <ArrowIcon diagonal />
        </a>
      </section>
    </>
  );
}
