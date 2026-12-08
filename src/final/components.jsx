import { useState } from "react";
import { imageUrl } from "./menuData";

export function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CupIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 20h24v11a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10V20Zm24 3h3a6 6 0 0 1 0 12h-4M8 43h30M18 14c-5-5 5-6 0-11M27 14c-5-5 5-6 0-11"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIllustration({ category }) {
  if (category === "dessert") {
    return (
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m12 29 22-13 19 16-41-3Zm0 0v22h41V32M12 39h41M12 45h41M8 55h49"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M34 16v-5m0 0c2-3 5-4 7-2m-7 2c-2-3-5-4-7-2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="34" cy="15" r="3" fill="currentColor" />
      </svg>
    );
  }
  if (category === "beverage") {
    return (
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 18h29l-4 37H22l-4-37ZM20 30h25M33 35l4-27h10M17 58h31"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m25 37 7 1-1 8-7-1 1-8Zm12 6 4 1-1 6-5-1 2-6Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M18 22a9 9 0 1 1 10-11"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return <CupIcon />;
}

export function CafeImage({
  photo,
  alt,
  className = "",
  priority = false,
  category = "coffee",
  width = 800,
}) {
  const [failed, setFailed] = useState(false);
  if (!photo || failed) {
    return (
      <div
        className={`image-placeholder ${className} placeholder-${category}`}
        role="img"
        aria-label={
          failed
            ? `${alt} — 사진을 불러올 수 없어 일러스트로 표시`
            : `${alt} 일러스트`
        }
      >
        <MenuIllustration category={category} />
        <span>
          {category === "dessert"
            ? "BAKED WITH LOVE"
            : category === "beverage"
              ? "A MOMENT TO REFRESH"
              : "BREWED WITH CARE"}
        </span>
        <small>DH BREW · ILLUSTRATION</small>
      </div>
    );
  }
  return (
    <img
      className={className}
      src={imageUrl(photo, width)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
    />
  );
}

export function Header({ route }) {
  const links = [
    { path: "/", ko: "홈", en: "HOME" },
    { path: "/menu", ko: "메뉴", en: "MENU" },
    { path: "/contact", ko: "방문·문의", en: "CONTACT" },
  ];
  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#/" aria-label="DH BREW 홈">
          <CupIcon />
          <span>
            DH BREW<small>COFFEE & SLOW MOMENTS</small>
          </span>
        </a>
        <nav aria-label="주 메뉴">
          {links.map((link) => (
            <a
              key={link.path}
              href={`#${link.path}`}
              aria-current={route === link.path ? "page" : undefined}
              aria-label={`${link.ko} ${link.en}`}
            >
              <span>{link.en}</span>
              <small>{link.ko}</small>
            </a>
          ))}
        </nav>
        <span className="header-note">
          ITAEWON, SEOUL <span>EST. 2026</span>
        </span>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <a className="footer-brand" href="#/">
            DH BREW<span>조금 느리게, 조금 더 따뜻하게.</span>
          </a>
          <p>© 2026 DH BREW. All Rights Reserved.</p>
        </div>
        <div className="footer-details">
          <span>서울 용산구 이태원로 23길 12, 1층</span>
          <span>화–일 10:00–22:00 · 월요일 휴무</span>
          <small>학습용 카페 홈페이지 · 매장 정보는 과제용 예시입니다.</small>
        </div>
        <a
          className="footer-top"
          href="#main-content"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "auto"
                : "smooth",
            });
            document
              .getElementById("main-content")
              ?.focus({ preventScroll: true });
          }}
        >
          맨 위로 ↑
        </a>
      </div>
    </footer>
  );
}

export function MenuCard({ item }) {
  return (
    <article className="menu-card">
      <div className="menu-card-visual">
        <CafeImage
          photo={item.image}
          alt={item.koreanName}
          category={item.category}
        />
        {item.tag && <span className="menu-tag">{item.tag}</span>}
      </div>
      <div className="menu-card-copy">
        <p className="menu-korean">{item.koreanName}</p>
        <h3>{item.name}</h3>
        <p className="menu-description">{item.description}</p>
        <p className="menu-price">
          {item.price.toLocaleString("ko-KR")}
          <span>원</span>
        </p>
      </div>
    </article>
  );
}
