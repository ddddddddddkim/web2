import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.history.replaceState({}, "", "/#/");
  window.scrollTo = jest.fn();
});

function openMenu() {
  window.history.replaceState({}, "", "/#/menu");
  render(<App />);
}

test("opens the home page and identifies the current navigation item", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /A Cup of Warmth/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "홈 HOME" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("combines category and Korean menu search", () => {
  openMenu();
  fireEvent.click(screen.getByRole("button", { name: "커피", exact: true }));
  fireEvent.change(screen.getByRole("searchbox", { name: "메뉴 검색" }), {
    target: { value: "라떼" },
  });
  expect(
    screen.getByRole("heading", { name: "Cafe Latte" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Vanilla Latte" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Americano" }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Basque Cheesecake" }),
  ).not.toBeInTheDocument();
});

test("supports case-insensitive English search and recovers from no results", () => {
  openMenu();
  const search = screen.getByRole("searchbox", { name: "메뉴 검색" });
  fireEvent.change(search, { target: { value: "VANILLA" } });
  expect(
    screen.getByRole("heading", { name: "Vanilla Latte" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Americano" }),
  ).not.toBeInTheDocument();
  fireEvent.change(search, { target: { value: "없는메뉴1234" } });
  expect(
    screen.queryByRole("heading", { name: "Vanilla Latte" }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "검색 초기화" }));
  expect(search).toHaveValue("");
  expect(
    screen.getByRole("heading", { name: "Americano" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Madeleine" }),
  ).toBeInTheDocument();
});

test("changes pages using navigation links and updates the document title", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "메뉴 MENU" }));
  await waitFor(() =>
    expect(
      screen.getByRole("heading", { name: "Our menu" }),
    ).toBeInTheDocument(),
  );
  expect(window.location.hash).toBe("#/menu");
  expect(screen.getByRole("link", { name: "메뉴 MENU" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(document.title).toMatch(/메뉴|Menu/i);
});

test("validates the contact email and previews entered content without sending", () => {
  window.history.replaceState({}, "", "/#/contact");
  render(<App />);
  const name = screen.getByRole("textbox", { name: "이름", exact: true });
  const email = screen.getByRole("textbox", { name: "이메일", exact: true });
  const message = screen.getByRole("textbox", {
    name: "문의 내용",
    exact: true,
  });
  fireEvent.change(name, { target: { value: "테스트 방문자" } });
  fireEvent.change(email, { target: { value: "invalid" } });
  expect(email.checkValidity()).toBe(false);
  fireEvent.change(email, { target: { value: "visitor@example.com" } });
  fireEvent.change(message, {
    target: { value: "디카페인 메뉴가 있는지 확인하고 싶습니다." },
  });
  fireEvent.click(screen.getByRole("button", { name: "작성 내용 확인" }));
  expect(
    screen.getByRole("heading", { name: "문의 내용 미리보기" }),
  ).toBeInTheDocument();
  expect(screen.getByText("visitor@example.com")).toBeInTheDocument();
});
