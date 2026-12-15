/* ==========================================================
   森屿 Minecraft — 全站脚本
   站点信息集中在这里配置，改一处全站生效
   ========================================================== */

const CONFIG = {
  SERVER_NAME: "森屿小破服",
  SERVER_IP: "play.senyumc.top:33347",           // Java 版进服地址（唯一进服地址）
  MAP_VIEW_URL: "https://map.senyumc.top",
  QQ_GROUP: "993653958",
  QQ_GROUP_URL: "https://qm.qq.com/q/R6Dm45ZpsK",
};

/* ---------- 小工具 ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function toast(msg) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.style.cssText =
      "position:fixed;left:50%;bottom:34px;transform:translateX(-50%) translateY(16px);" +
      "z-index:200;padding:10px 22px;border-radius:12px;font-size:14px;font-weight:600;" +
      "background:rgba(255,255,255,.96);border:1px solid rgba(13,148,136,.35);color:#0f766e;" +
      "backdrop-filter:blur(10px);box-shadow:0 10px 28px rgba(15,60,55,.16);opacity:0;" +
      "transition:all .3s ease;pointer-events:none;";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => { t.style.opacity = "1"; t.style.transform = "translateX(-50%) translateY(0)"; });
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.style.opacity = "0"; t.style.transform = "translateX(-50%) translateY(16px)"; }, 2200);
}

async function copyText(text, okMsg = "✅ 已复制到剪贴板") {
  try {
    await navigator.clipboard.writeText(text);
    toast(okMsg);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    ta.remove();
    if (ok) toast(okMsg);
    else toast(`复制失败，请手动复制：${text}`);
    return ok;
  }
}

/* ---------- 导航 ---------- */
function initNav() {
  const nav = $(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const burger = $(".nav-burger");
  const menu = $(".mobile-menu");
  if (burger && menu) {
    burger.addEventListener("click", () => menu.classList.toggle("open"));
    menu.addEventListener("click", (e) => { if (e.target.tagName === "A") menu.classList.remove("open"); });
  }

  // 高亮当前页导航
  const here = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    if (href === here || href === "./" + here) a.classList.add("active");
  });
}

/* ---------- 回到顶部 ---------- */
function initToTop() {
  const btn = document.createElement("button");
  btn.id = "toTop";
  btn.innerHTML = "↑";
  btn.title = "回到顶部";
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(btn);
  window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 500), { passive: true });
}

/* ---------- 星尘粒子 ---------- */
function initFireflies() {
  const box = $(".fireflies");
  if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const n = window.innerWidth < 700 ? 9 : 18;
  const palette = [
    "radial-gradient(circle, rgba(13, 148, 136, .6), rgba(13, 148, 136, 0) 70%)",
    "radial-gradient(circle, rgba(14, 165, 233, .55), rgba(14, 165, 233, 0) 70%)",
    "radial-gradient(circle, rgba(245, 158, 11, .55), rgba(245, 158, 11, 0) 70%)",
  ];
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    const dur = 9 + Math.random() * 14;
    s.style.left = Math.random() * 100 + "%";
    s.style.bottom = -(5 + Math.random() * 15) + "%";
    s.style.background = palette[i % palette.length];
    s.style.setProperty("--dx", (Math.random() * 120 - 60).toFixed(0) + "px");
    s.style.setProperty("--peak", (0.25 + Math.random() * 0.5).toFixed(2));
    s.style.animationDuration = dur + "s";
    s.style.animationDelay = -Math.random() * dur + "s";
    const sc = 0.6 + Math.random() * 1.2;
    s.style.transform = `scale(${sc})`;
    box.appendChild(s);
  }
}

/* ---------- 顶部滚动进度条 ---------- */
function initScrollProgress() {
  const bar = document.createElement("div");
  bar.id = "scrollProgress";
  document.body.appendChild(bar);
  const update = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + "%";
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

/* ---------- 进场动画 ---------- */
function initReveal() {
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { threshold: 0.08 }
  );
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------- 复制 IP / 加群按钮 ---------- */
function initActions() {
  /* 全站只提供 Java 版地址，所有「复制地址」按钮统一复制 CONFIG.SERVER_IP */
  $$("[data-copy-ip]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = CONFIG.SERVER_IP;
      const ok = await copyText(text, `✅ Java 版地址已复制：${text}`);
      if (ok && btn.classList.contains("ip-chip")) {
        btn.classList.add("copied");
        setTimeout(() => btn.classList.remove("copied"), 1800);
      }
    });
  });
  $$("[data-join-group]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await copyText(CONFIG.QQ_GROUP, "✅ 群号已复制，正在打开加群页面");
      window.open(CONFIG.QQ_GROUP_URL, "_blank");
    });
  });
  // 站内所有外链按配置回填
  $$("[data-link]").forEach((a) => {
    const key = a.dataset.link;
    if (CONFIG[key]) a.href = CONFIG[key];
    a.target = "_blank";
  });
  $$("[data-text]").forEach((el) => {
    el.textContent = CONFIG[el.dataset.text] ?? "";
  });
}

/* ---------- 玩法标签页 ---------- */
function initTabs() {
  const tabsBox = $("[data-tabs]");
  if (!tabsBox) return;
  const btns = $$(".tab-btn", tabsBox);
  const panels = $$(".tab-panel", tabsBox);
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      $(`#tab-${btn.dataset.tab}`, tabsBox)?.classList.add("active");
    });
  });
}

/* ---------- 捐助光荣榜 ---------- */
function initDonate() {
  const list = $("#donList");
  if (!list) return;
  fetch("./donate.json", { cache: "no-store" })
    .then((r) => r.json())
    .then((rows) => {
      const items = rows.filter((r) => r.name && r.amount);
      if (!items.length) {
        list.innerHTML = `<div class="don-empty">虚位以待，期待你的名字出现在这里 🌱</div>`;
        return;
      }
      list.innerHTML = items
        .map(
          (r) => `<div class="don-row">
            <span class="d-name">${String(r.name).replace(/</g, "&lt;")}</span>
            <span class="d-msg">${String(r.message || "").replace(/</g, "&lt;")}</span>
            <span class="d-amt">¥${r.amount}</span>
          </div>`
        )
        .join("");
    })
    .catch(() => { list.innerHTML = `<div class="don-empty">名单加载失败，请稍后刷新重试</div>`; });
}

/* ---------- 手册页目录滚动高亮 ---------- */
function initScrollSpy() {
  const toc = $(".toc");
  if (!toc) return;
  const links = $$("a", toc);
  const secs = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!secs.length) return;
  const io = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.remove("active"));
        const link = links.find((l) => l.getAttribute("href") === "#" + e.target.id);
        if (link) link.classList.add("active");
      });
    },
    { rootMargin: "-15% 0px -70% 0px" }
  );
  secs.forEach((s) => io.observe(s));
}

/* ---------- 手册目录（手机端默认收起） ---------- */
function initToc() {
  const toc = $("details.toc");
  if (!toc) return;
  const mobile = window.matchMedia("(max-width: 920px)");
  const sync = () => {
    if (mobile.matches) toc.open = false;
    else toc.open = true;
  };
  sync();
  if (mobile.addEventListener) mobile.addEventListener("change", sync);
  else if (mobile.addListener) mobile.addListener(sync);
  toc.addEventListener("click", (e) => {
    if (mobile.matches && e.target.closest("a")) toc.open = false;
  });
}

/* 手机端在脚本执行时先收起目录，避免首屏闪出整列目录 */
if (window.matchMedia && window.matchMedia("(max-width: 920px)").matches) {
  const earlyToc = document.querySelector("details.toc");
  if (earlyToc) earlyToc.open = false;
}

/* ---------- 启动 ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initNav();
  initFireflies();
  initReveal();
  initActions();
  initTabs();
  initDonate();
  initScrollSpy();
  initToc();
  initToTop();
});
