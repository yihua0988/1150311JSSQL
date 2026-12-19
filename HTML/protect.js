/* =========================================================================
 * 🛡️ protect.js (完整檢修版：SEO/社群絕對優先 + 零白畫面誤殺 + 精準反爬蟲)
 *    - 100% 放行：Google/Bing 全系列爬蟲、Lighthouse 檢測、社群預覽與內建瀏覽器
 *    - 不注入 noindex、不在跨域 iframe 靜默清白畫面，確保 SEO 與面試官瀏覽順暢
 *    - 精準攔截：Python/curl 請求庫、Selenium/ChromeDriver/Puppeteer/Playwright
 * ========================================================================= */
(function () {
  "use strict";

  const ua =
    typeof navigator !== "undefined" && navigator.userAgent
      ? navigator.userAgent
      : "";
  let isBlocked = false;

  // ---------------------------------------------------------------------
  // 1. 本地開發與內網測試環境放行 (含 IPv4 / IPv6 / file://)
  // ---------------------------------------------------------------------
  const hostname =
    typeof location !== "undefined" && location.hostname
      ? location.hostname
      : "";
  const isLocal =
    (typeof location !== "undefined" && location.protocol === "file:") ||
    !hostname ||
    /^(localhost|127\.0\.0\.1|\[?::1\]?|192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[0-1])\.)/.test(
      hostname,
    );

  // ---------------------------------------------------------------------
  // 2. 「搜尋引擎、官方檢測工具、社群預覽、通訊軟體內建瀏覽器」最優先白名單
  //    必須在所有 UA 長度檢查、iframe 防護、webdriver 檢查之前執行
  // ---------------------------------------------------------------------
  const SEO_AND_SOCIAL_WHITELIST = new RegExp(
    [
      // Google 全系列檢索、渲染、結構化資料與效能檢測
      "Googlebot",
      "Google-InspectionTool",
      "Storebot-Google",
      "GoogleOther",
      "APIs-Google",
      "Mediapartners-Google",
      "AdsBot-Google",
      "Google-Read-Aloud",
      "DuplexWeb-Google",
      "Google Favicon",
      "Google-Site-Verification",
      "Google-Safety",
      "FeedFetcher-Google",
      "GoogleProducer",
      "GoogleWebLight",
      "Google-Structured-Data-Testing-Tool",
      "Chrome-Lighthouse",
      "PTST\\/",
      // 主流國際搜尋引擎
      "bingbot",
      "adidxbot",
      "MicrosoftPreview",
      "BingPreview",
      "Slurp",
      "DuckDuckBot",
      "Baiduspider",
      "YandexBot",
      "Sogou",
      "Applebot",
      "NaverBot",
      "Yeti",
      "SeznamBot",
      "Qwantify",
      // 社群平台預覽爬蟲 & 通訊軟體內建瀏覽器
      "facebookexternalhit",
      "Facebot",
      "FBAN",
      "FBAV",
      "FB_IAB",
      "Instagram",
      "Barcelona",
      "Threads",
      "Line\\/",
      "Line-Poker",
      "LIFF",
      "MicroMessenger",
      "KAKAOTALK",
      "Twitterbot",
      "LinkedInBot",
      "Discordbot",
      "TelegramBot",
      "WhatsApp",
      "Slackbot",
      "Pinterestbot",
      "SkypeUriPreview",
    ].join("|"),
    "i",
  );

  // 本地環境或命中白名單：直接放行，不做任何攔截或 DOM 干擾
  if (isLocal || SEO_AND_SOCIAL_WHITELIST.test(ua)) {
    return;
  }

  // ---------------------------------------------------------------------
  // 3. 動態注入 CSS：禁止一般訪客選取文字（保留輸入框、信箱連結與指定區塊）
  // ---------------------------------------------------------------------
  function injectNoSelectCSS() {
    const inject = () => {
      if (
        isBlocked ||
        !document.head ||
        document.getElementById("anti-select-style")
      )
        return;
      const style = document.createElement("style");
      style.id = "anti-select-style";
      style.type = "text/css";
      style.textContent = `
                html, body {
                    -webkit-user-select: none !important;
                    -moz-user-select: none !important;
                    -ms-user-select: none !important;
                    user-select: none !important;
                }
                input, textarea, [contenteditable="true"], a[href^="mailto:"], .allow-select {
                    -webkit-user-select: text !important;
                    -moz-user-select: text !important;
                    -ms-user-select: text !important;
                    user-select: text !important;
                }
            `;
      document.head.appendChild(style);
    };

    if (document.head) {
      inject();
    } else {
      document.addEventListener("DOMContentLoaded", inject, { once: true });
    }
  }

  // ---------------------------------------------------------------------
  // 4. 惡意爬蟲、無頭自動化工具與程式請求庫黑名單（含單字邊界防誤傷）
  // ---------------------------------------------------------------------
  const STRICT_BAD_BOT_REGEX = new RegExp(
    [
      // 無頭瀏覽器與自動化控制框架
      "HeadlessChrome",
      "PhantomJS",
      "SlimerJS",
      "Nightmare",
      "Playwright",
      "Puppeteer",
      "Selenium",
      "WebDriver",
      "Cypress",
      "Splash\\/",
      "HtmlUnit",
      "CasperJS",
      // 程式語言 HTTP 請求庫與命令列工具
      "Python-urllib",
      "python-requests",
      "aiohttp",
      "httpx",
      "pycurl",
      "Scrapy",
      "Apache-HttpClient",
      "OkHttp",
      "\\bJava\\/",
      "Jsoup",
      "Go-http-client",
      "\\bcolly\\b",
      "fasthttp",
      "node-fetch",
      "\\baxios\\/",
      "\\bgot\\/",
      "undici",
      "superagent",
      "\\bcurl\\/",
      "\\bwget\\/",
      "libwww-perl",
      "\\bPHP\\/",
      "GuzzleHttp",
      "RestSharp",
      "PostmanRuntime",
      "Insomnia",
      // 高消耗商業爬蟲與資料收割機器人
      "AhrefsBot",
      "SemrushBot",
      "MJ12bot",
      "DotBot",
      "PetalBot",
      "Bytespider",
      "BLEXBot",
      "DataForSeoBot",
      "MegaIndex",
      "SeekportBot",
      "ZoominfoBot",
      "CCBot",
      "Diffbot",
      "omgili",
      "GPTBot",
      "ClaudeBot",
    ].join("|"),
    "i",
  );

  // ---------------------------------------------------------------------
  // 5. 掃描自動化框架注入的全域變數（同時覆蓋 window / document 與底線變體）
  // ---------------------------------------------------------------------
  function hasAutomationFrameworkGlobals() {
    const strictAutomatedKeys = [
      "__playwright",
      "__pw_manual",
      "_Selenium_IDE_Recorder",
      "_selenium",
      "calledSelenium",
      "__webdriver_evaluate",
      "__selenium_evaluate",
      "__webdriver_script_function",
      "__webdriver_script_func",
      "__webdriver_script_fn",
      "__fxdriver_evaluate",
      "__driver_unwrapped",
      "__webdriver_unwrapped",
      "__driver_evaluate",
      "__selenium_unwrapped",
      "__fxdriver_unwrapped",
      "callPhantom",
      "_phantom",
      "__phantomas",
      "__nightmare",
    ];

    for (let i = 0; i < strictAutomatedKeys.length; i++) {
      const key = strictAutomatedKeys[i];
      if (
        typeof window[key] !== "undefined" &&
        window[key] !== null &&
        window[key] !== false
      ) {
        return true;
      }
    }

    // 正確匹配 ChromeDriver 帶底線與可選 $ 符號的注入變數
    const cdcRegex = /^(\$?cdc_[a-zA-Z0-9_]+|__\$webdriverAsyncExecutor)$/;
    try {
      const docProps = Object.getOwnPropertyNames(document);
      for (let i = 0; i < docProps.length; i++) {
        if (cdcRegex.test(docProps[i])) return true;
      }
      const winProps = Object.getOwnPropertyNames(window);
      for (let i = 0; i < winProps.length; i++) {
        if (cdcRegex.test(winProps[i])) return true;
      }
    } catch (e) {}

    return false;
  }

  // ---------------------------------------------------------------------
  // 6. 觸發 403 攔截畫面（絕不加 noindex，並防止後續 HTML 串流覆蓋）
  // ---------------------------------------------------------------------
  function triggerBlock(code) {
    if (isBlocked) return;
    isBlocked = true;

    try {
      if (typeof window.stop === "function") window.stop();
    } catch (e) {}

    const blockHTML = `
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>403 Access Denied</title>
            </head>
            <body style="background:#090d16; color:#f8fafc; font-family:system-ui,-apple-system,sans-serif; display:flex; justify-content:center; align-items:center; min-height:100vh; margin:0;">
                <div style="background:#1e293b; border:1px solid #ef4444; border-radius:16px; padding:40px; max-width:520px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.6); margin:20px;">
                    <div style="font-size:48px; margin-bottom:12px;">🛡️</div>
                    <h1 style="color:#f87171; font-size:26px; margin:0 0 12px 0;">403 Access Denied</h1>
                    <p style="color:#cbd5e1; font-size:16px; line-height:1.6; margin:0 0 20px 0;">
                        系統偵測到自動化爬蟲或非授權的腳本存取，已主動阻斷連線。
                    </p>
                    <div style="background:#0f172a; color:#38bdf8; font-family:monospace; font-size:13px; padding:10px; border-radius:8px; border:1px solid #334155; word-break:break-all;">
                        DEFENSE_SIGNATURE: ${code}
                    </div>
                </div>
            </body>
        `;

    const renderBlock = () => {
      if (document.documentElement) {
        document.documentElement.innerHTML = blockHTML;
      }
    };

    renderBlock();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", renderBlock, {
        once: true,
      });
    }
  }

  // ---------------------------------------------------------------------
  // 7. 防惡意跨域 iframe 嵌入（無法跳轉時顯示安全開新視窗提示，絕不變白畫面）
  // ---------------------------------------------------------------------
  function checkIframeProtection() {
    if (window.top === window.self) return;

    const ref = document.referrer || "";
    const isAllowedFrame =
      /google\.|googleusercontent\.com|bing\.com|archive\.org/i.test(ref);
    if (isAllowedFrame) return;

    try {
      if (window.top.location.hostname !== window.self.location.hostname) {
        window.top.location = window.self.location.href;
      }
    } catch (e) {
      const renderFrameNotice = () => {
        if (isBlocked || !document.documentElement) return;
        document.documentElement.innerHTML = `
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>請在新分頁開啟網站</title>
                    </head>
                    <body style="background:#090d16; color:#f8fafc; font-family:system-ui,-apple-system,sans-serif; display:flex; justify-content:center; align-items:center; min-height:100vh; margin:0;">
                        <div style="background:#1e293b; border:1px solid #38bdf8; border-radius:16px; padding:36px; max-width:460px; text-align:center; margin:20px;">
                            <h2 style="color:#38bdf8; margin:0 0 12px 0;">此網站不支援外部內嵌檢視</h2>
                            <p style="color:#cbd5e1; font-size:15px; line-height:1.6; margin:0 0 24px 0;">
                                為確保瀏覽安全與完整互動體驗，請點擊下方按鈕於新分頁開啟。
                            </p>
                            <a id="open-origin-btn" target="_blank" rel="noopener noreferrer"
                               style="display:inline-block; background:#007bff; color:#fff; text-decoration:none; font-weight:700; padding:12px 24px; border-radius:8px;">
                                在新分頁開啟原網站
                            </a>
                        </div>
                    </body>
                `;
        const btn = document.getElementById("open-origin-btn");
        if (btn) btn.href = window.location.href;
      };

      renderFrameNotice();
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderFrameNotice, {
          once: true,
        });
      }
    }
  }

  // ---------------------------------------------------------------------
  // 8. 核心檢測流程
  // ---------------------------------------------------------------------
  function runSecurityCheck() {
    if (isBlocked) return;

    // [A] 空白或異常短的偽造 UA（排在白名單之後，不怕誤傷短名稱預覽機器人）
    if (!ua || ua.trim().length < 12) {
      return triggerBlock("ERR_EMPTY_USER_AGENT");
    }

    // [B] 明確爬蟲與自動化腳本 UA 黑名單
    if (STRICT_BAD_BOT_REGEX.test(ua)) {
      return triggerBlock("ERR_AUTOMATED_CRAWLER_UA");
    }

    // [C] Chromium Client Hints 自爆無頭自動化特徵
    try {
      if (
        navigator.userAgentData &&
        Array.isArray(navigator.userAgentData.brands)
      ) {
        const brandStr = navigator.userAgentData.brands
          .map((b) => b.brand)
          .join(" ");
        if (/HeadlessChrome|Playwright|Puppeteer/i.test(brandStr)) {
          return triggerBlock("ERR_HEADLESS_CLIENT_HINT");
        }
      }
    } catch (e) {}

    // [D] 掃描自動化框架注入之全域變數
    if (hasAutomationFrameworkGlobals()) {
      return triggerBlock("ERR_DRIVER_INJECTED_GLOBALS");
    }

    // [E] 標準 WebDriver 旗標
    if (navigator.webdriver === true) {
      return triggerBlock("ERR_WEBDRIVER_ACTIVE");
    }
  }

  // ---------------------------------------------------------------------
  // 啟動順序：先跑反爬蟲檢查 ➔ 沒被擋才注入防選取 CSS 與檢查 iframe
  // ---------------------------------------------------------------------
  runSecurityCheck();

  if (!isBlocked) {
    injectNoSelectCSS();
    checkIframeProtection();
    // DOM 載入完成後再複檢一次，防止延遲注入的自動化驅動變數
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", runSecurityCheck, {
        once: true,
      });
    }
  }
})();
