import { useState } from "react";
import { MenuCard } from "./components";
import { categories, menuItems } from "./menuData";

export default function MenuPage() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase("ko-KR");
  const visibleItems = menuItems.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      `${item.name} ${item.koreanName} ${item.description}`
        .toLocaleLowerCase("ko-KR")
        .includes(normalizedQuery),
  );
  function resetFilters() {
    setCategory("all");
    setQuery("");
  }
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">MADE WITH CARE, SERVED WITH WARMTH</p>
        <h1>
          Our <em>menu</em>
        </h1>
        <p>
          매일의 커피, 계절의 한 잔, 그리고 달콤한 디저트.
          <br />
          지금 당신에게 필요한 작은 즐거움을 찾아보세요.
        </p>
        <span className="intro-number" aria-hidden="true">
          01—12
        </span>
      </section>
      <section className="menu-section container" aria-label="메뉴 목록">
        <div className="menu-toolbar">
          <div
            className="category-filters"
            role="group"
            aria-label="메뉴 카테고리"
          >
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  category === item.id
                    ? "filter-button selected"
                    : "filter-button"
                }
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
                <span aria-hidden="true">{item.english}</span>
              </button>
            ))}
          </div>
          <div className="search-box">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="10.5"
                cy="10.5"
                r="6.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="m16 16 4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="메뉴 검색"
              placeholder="메뉴를 검색해 보세요"
            />
          </div>
        </div>
        <div className="menu-results">
          <p role="status" aria-live="polite">
            {categories.find((item) => item.id === category).label}{" "}
            <span>·</span> {visibleItems.length}개의 메뉴
          </p>
          {(query || category !== "all") && (
            <button
              type="button"
              className="reset-button"
              aria-label="검색 초기화"
              onClick={resetFilters}
            >
              검색 초기화 ↺
            </button>
          )}
          <span className="menu-price-note">모든 가격은 원화 기준입니다.</span>
        </div>
        {visibleItems.length ? (
          <div className="menu-grid">
            {visibleItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true">⌕</span>
            <h2>찾으시는 메뉴가 없어요.</h2>
            <p>다른 검색어를 입력하거나 전체 메뉴를 살펴보세요.</p>
            <button
              type="button"
              className="button button-primary"
              onClick={resetFilters}
            >
              전체 메뉴 보기
            </button>
          </div>
        )}
        <div className="menu-note">
          <span>GOOD TO KNOW</span>
          <p>
            함께 즐기면 더 좋은 커피와 디저트. 알레르기 관련 정보는 방문 시
            확인해 주세요.
          </p>
        </div>
      </section>
    </>
  );
}
