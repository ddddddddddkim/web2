/* Run with the app server running: npm run report */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium, request } = require("playwright");

const root = path.resolve(__dirname, "..");
const reportDir = path.join(root, "report");
const screenshots = path.join(reportDir, "screenshots");
const appUrl = (process.env.APP_URL || "http://127.0.0.1:3000").replace(
  /\/$/,
  "",
);
const outputPdf = path.join(
  reportDir,
  "2601110282_김동현_웹프로그래밍활용_기말과제.pdf",
);

async function capture(page, name) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(
    () =>
      Array.from(document.images)
        .filter((img) => img.getBoundingClientRect().top < window.innerHeight)
        .every((img) => img.complete),
    undefined,
    { timeout: 15000 },
  );
  await page.screenshot({
    path: path.join(screenshots, name),
    animations: "disabled",
  });
}

async function main() {
  fs.mkdirSync(screenshots, { recursive: true });
  const executablePath =
    process.env.CHROMIUM_PATH ||
    (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox"],
  });
  const checks = [];
  let assetRequest;
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
      locale: "ko-KR",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    // Managed Cloud supplies its proxy CA to Node. Use that verified HTTPS
    // transport for remote assets when Chromium has a separate trust store.
    const inheritedProxy = process.env.HTTPS_PROXY || process.env.https_proxy;
    if (inheritedProxy && process.env.NODE_EXTRA_CA_CERTS) {
      assetRequest = await request.newContext({ proxy: { server: inheritedProxy } });
      await page.route(/^https:\/\/(images\.unsplash\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//, async (route) => {
        try {
          const response = await assetRequest.get(route.request().url());
          await route.fulfill({ response });
        } catch {
          await route.abort();
        }
      });
    }

    await page.goto(`${appUrl}/#/`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: /A Cup of Warmth/i }).waitFor();
    await capture(page, "home-desktop.png");
    await page.getByRole("link", { name: "메뉴 MENU" }).click();
    await page.getByRole("heading", { name: "Our menu" }).waitFor();
    assert.equal(new URL(page.url()).hash, "#/menu");
    await capture(page, "menu-desktop.png");
    await page.reload({ waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Our menu" }).waitFor();
    checks.push("페이지 이동 및 메뉴 직접 주소 새로고침");
    await page.keyboard.press("Tab");
    const firstFocus = await page.evaluate(
      () => document.activeElement.textContent,
    );
    assert.match(firstFocus, /본문/);
    await page.keyboard.press("Enter");
    assert.equal(new URL(page.url()).hash, "#/menu");
    assert.equal(
      await page.evaluate(() => document.activeElement.id),
      "main-content",
    );
    checks.push("키보드 본문 바로가기 및 페이지 유지");

    const itemNames = [
      "Americano",
      "Cafe Latte",
      "Vanilla Latte",
      "Cold Brew",
      "Hot Chocolate",
      "Grapefruit Ade",
      "Yuja Tea",
      "Lemonade",
      "Basque Cheesecake",
      "Brownie",
      "Croffle",
      "Madeleine",
    ];
    for (const name of itemNames) {
      assert.equal(
        await page.getByRole("heading", { name, exact: true }).count(),
        1,
      );
    }
    await page.getByRole("button", { name: "디저트", exact: true }).click();
    assert.equal(
      await page
        .getByRole("heading", { name: "Americano", exact: true })
        .count(),
      0,
    );
    for (const name of itemNames.slice(8)) {
      assert.equal(
        await page.getByRole("heading", { name, exact: true }).count(),
        1,
      );
    }
    await capture(page, "menu-filter.png");
    await page.getByRole("button", { name: "커피", exact: true }).click();
    const search = page.getByRole("searchbox", { name: "메뉴 검색" });
    await search.fill("라떼");
    assert.equal(
      await page
        .getByRole("heading", { name: "Cafe Latte", exact: true })
        .count(),
      1,
    );
    assert.equal(
      await page
        .getByRole("heading", { name: "Vanilla Latte", exact: true })
        .count(),
      1,
    );
    assert.equal(
      await page
        .getByRole("heading", { name: "Americano", exact: true })
        .count(),
      0,
    );
    await search.fill("VANILLA");
    assert.equal(
      await page
        .getByRole("heading", { name: "Vanilla Latte", exact: true })
        .count(),
      1,
    );
    await search.fill("없는메뉴1234");
    for (const name of itemNames) {
      assert.equal(
        await page.getByRole("heading", { name, exact: true }).count(),
        0,
      );
    }
    await page
      .getByRole("button", { name: "검색 초기화", exact: true })
      .click();
    assert.equal(await search.inputValue(), "");
    assert.equal(
      await page
        .getByRole("heading", { name: "Madeleine", exact: true })
        .count(),
      1,
    );
    checks.push("12종 메뉴, 카테고리 필터, 한·영 검색, 빈 결과 및 초기화");

    await page.getByRole("link", { name: "방문·문의 CONTACT" }).click();
    await page.getByRole("heading", { name: "Come for a coffee." }).waitFor();
    await page.setViewportSize({ width: 1440, height: 1200 });
    await capture(page, "contact-desktop.png");
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goBack();
    await page.getByRole("heading", { name: "Our menu" }).waitFor();
    await page.goForward();
    await page.getByRole("heading", { name: "Come for a coffee." }).waitFor();
    checks.push("브라우저 뒤로·앞으로 이동");

    const requestMethods = [];
    page.on("request", (request) => requestMethods.push(request.method()));
    await page
      .getByRole("button", { name: "작성 내용 확인", exact: true })
      .click();
    assert.equal(
      await page.getByRole("heading", { name: "문의 내용 미리보기" }).count(),
      0,
    );
    await page.getByRole("textbox", { name: "이름", exact: true }).fill("   ");
    await page
      .getByRole("textbox", { name: "이메일", exact: true })
      .fill("visitor@example.com");
    await page
      .getByRole("textbox", { name: "문의 내용", exact: true })
      .fill("문의 테스트");
    await page
      .getByRole("button", { name: "작성 내용 확인", exact: true })
      .click();
    assert.equal(
      await page.getByRole("heading", { name: "문의 내용 미리보기" }).count(),
      0,
    );
    await page
      .getByRole("textbox", { name: "이름", exact: true })
      .fill("테스트 방문자");
    await page
      .getByRole("textbox", { name: "이메일", exact: true })
      .fill("invalid");
    await page
      .getByRole("textbox", { name: "문의 내용", exact: true })
      .fill("디카페인 메뉴를 확인하고 싶습니다.");
    await page
      .getByRole("button", { name: "작성 내용 확인", exact: true })
      .click();
    assert.equal(
      await page.getByRole("heading", { name: "문의 내용 미리보기" }).count(),
      0,
    );
    await page
      .getByRole("textbox", { name: "이메일", exact: true })
      .fill("visitor@example.com");
    await page
      .getByRole("button", { name: "작성 내용 확인", exact: true })
      .click();
    await page.getByRole("heading", { name: "문의 내용 미리보기" }).waitFor();
    assert.equal(requestMethods.filter((method) => method !== "GET").length, 0);
    checks.push("필수 입력·공백·이메일 검증 및 실제 발송 없는 문의 미리보기");

    for (const width of [360, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: width < 500 ? 844 : 1000 });
      for (const route of ["/", "/menu", "/contact"]) {
        await page.goto(`${appUrl}/#${route}`, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        );
        assert.equal(
          overflow,
          false,
          `Horizontal overflow: ${width}px ${route}`,
        );
        if (width === 390 && route === "/")
          await capture(page, "mobile-home.png");
        if (width === 390 && route === "/menu")
          await capture(page, "mobile-menu.png");
      }
    }
    checks.push("360·390·768·1440px에서 3페이지 가로 넘침 없음");
    assert.deepEqual(errors, [], "Browser runtime errors");
    checks.push("브라우저 JavaScript 실행 오류 없음");

    const report = await browser.newPage({
      viewport: { width: 1000, height: 1200 },
    });
    const reportHtml = fs
      .readFileSync(path.join(reportDir, "report.html"), "utf8")
      .replace(
        /src="(screenshots\/[^"]+\.png)"/g,
        (_, relativePath) =>
          `src="data:image/png;base64,${fs.readFileSync(path.join(reportDir, relativePath)).toString("base64")}"`,
      );
    await report.setContent(reportHtml, { waitUntil: "load" });
    await report.evaluate(() => document.fonts.ready);
    await report.waitForFunction(() =>
      Array.from(document.images).every(
        (img) => img.complete && img.naturalWidth > 0,
      ),
    );
    await report.emulateMedia({ media: "print" });
    const overflowPages = await report
      .locator(".page")
      .evaluateAll((pages) =>
        pages
          .map((page, index) => ({
            page: index + 1,
            overflow: page.scrollHeight > page.clientHeight + 2,
          }))
          .filter((page) => page.overflow),
      );
    assert.deepEqual(overflowPages, [], "Report page overflow");
    const overlappingFooters = await report
      .locator(".page")
      .evaluateAll((pages) =>
        pages.flatMap((page, index) => {
          const footer = page.querySelector(".footer");
          if (!footer) return [];
          const bottom = Math.max(
            ...Array.from(page.children)
              .filter((child) => child !== footer)
              .map((child) => child.getBoundingClientRect().bottom),
          );
          return bottom > footer.getBoundingClientRect().top - 2
            ? [index + 1]
            : [];
        }),
      );
    assert.deepEqual(overlappingFooters, [], "Report text overlaps footer");
    await report.pdf({
      path: outputPdf,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: false,
      preferCSSPageSize: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });
    checks.push("보고서 이미지 로드 및 A4 페이지 넘침 검사");
    fs.writeFileSync(
      path.join(reportDir, "verification.json"),
      JSON.stringify(
        {
          result: "passed",
          checks,
          screenshots: fs.readdirSync(screenshots).sort(),
        },
        null,
        2,
      ) + "\n",
    );
    console.log(checks.map((check) => `PASS ${check}`).join("\n"));
    console.log(`PDF ${outputPdf}`);
  } finally {
    await browser.close();
    if (assetRequest) await assetRequest.dispose();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
