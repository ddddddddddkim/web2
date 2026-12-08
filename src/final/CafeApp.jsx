import { useEffect, useRef, useState } from "react";
import { Footer, Header } from "./components";
import HomePage from "./HomePage";
import MenuPage from "./MenuPage";
import ContactPage from "./ContactPage";
import "./cafe.css";

const routes = {
  "/": { title: "DH BREW — 이태원의 작은 커피숍", Component: HomePage },
  "/menu": { title: "메뉴 | DH BREW", Component: MenuPage },
  "/contact": { title: "방문·문의 | DH BREW", Component: ContactPage },
};

function currentRoute() {
  const hash = window.location.hash.slice(1) || "/";
  return Object.prototype.hasOwnProperty.call(routes, hash) ? hash : "/";
}

export default function CafeApp() {
  const [route, setRoute] = useState(currentRoute);
  const mainRef = useRef(null);
  const previousRoute = useRef(route);
  useEffect(() => {
    const updateRoute = () => setRoute(currentRoute());
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);
  useEffect(() => {
    document.title = routes[route].title;
    if (previousRoute.current !== route) {
      window.scrollTo({ top: 0, behavior: "instant" });
      mainRef.current?.focus({ preventScroll: true });
      previousRoute.current = route;
    }
  }, [route]);
  const Page = routes[route].Component;
  return (
    <div className="cafe-app">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        본문 바로가기
      </a>
      <Header route={route} />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Page key={route} />
      </main>
      <Footer />
    </div>
  );
}
