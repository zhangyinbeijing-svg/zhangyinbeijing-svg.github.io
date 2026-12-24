/* =========================================================
   中国铁道出版社官网改版原型 — 第三方对接 AI 智能检索对话框
   流程：第三方身份验证（SSO/OAuth） -> 对话框交互 -> 模拟第三方AI接口返回图书与数字产品
   ========================================================= */
(function () {
  if (window.__TD_AI_CHAT_INIT__) return;
  window.__TD_AI_CHAT_INIT__ = true;

  const AUTH_KEY = "tdpress_ai_thirdparty_auth";

  const QUICK_PROMPTS = [
    "我要找高铁相关的书和数字产品",
    "推荐铁路劳动安全警示教学片",
    "有没有轨道交通教材和数字课程？",
    "查找铁路工程建设标准规范",
    "我想找建社75周年和铁路文化读物"
  ];

  function getAuthState() {
    try {
      return JSON.parse(sessionStorage.getItem(AUTH_KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  function setAuthState(data) {
    if (data) sessionStorage.setItem(AUTH_KEY, JSON.stringify(data));
    else sessionStorage.removeItem(AUTH_KEY);
  }

  function injectStyles() {
    if (document.getElementById("tdAiChatStyles")) return;
    const style = document.createElement("style");
    style.id = "tdAiChatStyles";
    style.textContent = `
      .td-ai-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(10, 22, 40, 0.56);
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        z-index: 320;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 18px;
      }
      .td-ai-backdrop.open { display: flex; }

      /* Auth Modal */
      .td-ai-auth-box {
        width: 100%;
        max-width: 460px;
        background: #ffffff;
        border-radius: 14px;
        border-top: 4px solid var(--brand-primary, #0f2b4c);
        box-shadow: 0 20px 50px rgba(10, 22, 40, 0.28);
        overflow: hidden;
        animation: tdAiPop 0.2s ease;
      }
      @keyframes tdAiPop {
        from { opacity: 0; transform: translateY(10px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .td-ai-auth-head {
        padding: 18px 22px;
        border-bottom: 1px solid var(--border-light, #e2e8f0);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .td-ai-auth-head h3 {
        margin: 0;
        font-size: 17px;
        color: var(--brand-primary, #0f2b4c);
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .td-ai-auth-body { padding: 20px 22px 22px; }
      .td-ai-provider-card {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 14px;
        border-radius: 10px;
        background: var(--brand-tint, #eef4fa);
        border: 1px solid rgba(30, 77, 130, 0.2);
        margin-bottom: 16px;
      }
      .td-ai-provider-badge {
        width: 40px;
        height: 40px;
        border-radius: 10px;
        background: linear-gradient(135deg, var(--brand-primary, #0f2b4c), var(--brand-secondary, #1e4d82));
        color: #ffffff;
        display: grid;
        place-items: center;
        font-size: 18px;
        flex-shrink: 0;
      }
      .td-ai-field {
        margin-bottom: 13px;
      }
      .td-ai-field label {
        display: block;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--text-secondary, #4a5568);
        margin-bottom: 5px;
      }
      .td-ai-field input {
        width: 100%;
        height: 40px;
        padding: 0 12px;
        border: 1px solid var(--border-strong, #cbd5e1);
        border-radius: 8px;
        font-size: 13.5px;
        color: var(--text-primary, #1a202c);
      }
      .td-ai-field input:focus {
        outline: none;
        border-color: var(--brand-secondary, #1e4d82);
        box-shadow: 0 0 0 3px rgba(30, 77, 130, 0.14);
      }
      .td-ai-auth-foot {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 18px;
      }

      /* Chat Dialog */
      .td-ai-chat-box {
        width: 100%;
        max-width: 820px;
        height: min(84vh, 720px);
        background: #ffffff;
        border-radius: 16px;
        box-shadow: 0 24px 60px rgba(10, 22, 40, 0.34);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: tdAiPop 0.2s ease;
      }
      .td-ai-chat-head {
        background: linear-gradient(120deg, var(--brand-primary, #0f2b4c), var(--brand-secondary, #1e4d82));
        color: #ffffff;
        padding: 15px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-shrink: 0;
      }
      .td-ai-head-left {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      .td-ai-avatar {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.18);
        border: 1px solid rgba(255, 255, 255, 0.3);
        display: grid;
        place-items: center;
        font-size: 18px;
        flex-shrink: 0;
      }
      .td-ai-head-title {
        font-size: 16px;
        font-weight: 800;
        line-height: 1.25;
      }
      .td-ai-head-sub {
        font-size: 11.5px;
        opacity: 0.86;
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 2px;
        flex-wrap: wrap;
      }
      .td-ai-status-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #4ade80;
        display: inline-block;
      }
      .td-ai-head-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .td-ai-head-btn {
        border: 1px solid rgba(255, 255, 255, 0.32);
        background: rgba(255, 255, 255, 0.12);
        color: #ffffff;
        padding: 5px 10px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 600;
      }
      .td-ai-head-btn:hover { background: rgba(255, 255, 255, 0.24); }
      .td-ai-close-btn {
        width: 30px;
        height: 30px;
        border-radius: 8px;
        border: none;
        background: rgba(255, 255, 255, 0.16);
        color: #ffffff;
        font-size: 18px;
        line-height: 1;
        display: grid;
        place-items: center;
      }
      .td-ai-close-btn:hover { background: rgba(255, 255, 255, 0.3); }

      /* Chat Messages Stream */
      .td-ai-messages {
        flex: 1;
        overflow-y: auto;
        padding: 20px;
        background: #f8fafc;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .td-ai-msg {
        display: flex;
        gap: 10px;
        max-width: 92%;
      }
      .td-ai-msg.user {
        align-self: flex-end;
        flex-direction: row-reverse;
      }
      .td-ai-msg-icon {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        display: grid;
        place-items: center;
        font-size: 14px;
        font-weight: 700;
        flex-shrink: 0;
      }
      .td-ai-msg.bot .td-ai-msg-icon {
        background: var(--brand-primary, #0f2b4c);
        color: #ffffff;
      }
      .td-ai-msg.user .td-ai-msg-icon {
        background: var(--brand-accent, #b81d24);
        color: #ffffff;
      }
      .td-ai-bubble {
        padding: 13px 16px;
        border-radius: 12px;
        font-size: 13.8px;
        line-height: 1.7;
        box-shadow: 0 2px 8px rgba(15, 43, 76, 0.06);
      }
      .td-ai-msg.bot .td-ai-bubble {
        background: #ffffff;
        border: 1px solid var(--border-light, #e2e8f0);
        color: var(--text-primary, #1a202c);
        border-top-left-radius: 4px;
      }
      .td-ai-msg.user .td-ai-bubble {
        background: var(--brand-primary, #0f2b4c);
        color: #ffffff;
        border-top-right-radius: 4px;
      }

      /* Result Groups inside AI Bubble */
      .td-ai-res-section {
        margin-top: 12px;
        padding-top: 10px;
        border-top: 1px dashed var(--border-strong, #cbd5e1);
      }
      .td-ai-res-heading {
        font-size: 12px;
        font-weight: 700;
        color: var(--brand-primary, #0f2b4c);
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .td-ai-res-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }
      .td-ai-res-card {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 10px 12px;
        border-radius: 8px;
        border: 1px solid var(--border-light, #e2e8f0);
        background: #f8fafc;
        transition: all 0.18s ease;
        text-decoration: none;
        color: inherit;
      }
      .td-ai-res-card:hover {
        background: #ffffff;
        border-color: var(--brand-secondary, #1e4d82);
        box-shadow: 0 4px 12px rgba(15, 43, 76, 0.08);
        transform: translateY(-1px);
      }
      .td-ai-res-badges {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 10.5px;
      }
      .td-ai-badge {
        padding: 1px 6px;
        border-radius: 4px;
        font-weight: 700;
      }
      .td-ai-badge.book { background: #e0ecfa; color: #0f2b4c; }
      .td-ai-badge.digital { background: #fee2e2; color: #991b1b; }
      .td-ai-res-title {
        font-size: 13px;
        font-weight: 700;
        color: var(--brand-primary, #0f2b4c);
        line-height: 1.35;
      }
      .td-ai-res-meta {
        font-size: 11.5px;
        color: var(--text-muted, #64748b);
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }
      .td-ai-res-price {
        color: var(--brand-accent, #b81d24);
        font-weight: 700;
      }
      .td-ai-api-foot {
        margin-top: 10px;
        font-size: 11px;
        color: var(--text-muted, #64748b);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
      }

      /* Quick Prompts & Input Bar */
      .td-ai-quick-bar {
        padding: 10px 18px 8px;
        background: #ffffff;
        border-top: 1px solid var(--border-light, #e2e8f0);
        display: flex;
        align-items: center;
        gap: 6px;
        overflow-x: auto;
        flex-shrink: 0;
      }
      .td-ai-quick-chip {
        border: 1px solid var(--border-strong, #cbd5e1);
        background: var(--bg-subtle, #f1f5f9);
        color: var(--text-secondary, #4a5568);
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        white-space: nowrap;
        transition: all 0.15s ease;
      }
      .td-ai-quick-chip:hover {
        background: var(--brand-tint, #eef4fa);
        border-color: var(--brand-secondary, #1e4d82);
        color: var(--brand-primary, #0f2b4c);
      }

      .td-ai-input-bar {
        padding: 12px 18px 14px;
        background: #ffffff;
        display: flex;
        gap: 10px;
        align-items: flex-end;
        flex-shrink: 0;
      }
      .td-ai-textarea {
        flex: 1;
        min-height: 44px;
        max-height: 110px;
        padding: 10px 14px;
        border: 1.5px solid var(--border-strong, #cbd5e1);
        border-radius: 10px;
        font-size: 14px;
        resize: none;
        line-height: 1.45;
      }
      .td-ai-textarea:focus {
        outline: none;
        border-color: var(--brand-secondary, #1e4d82);
        box-shadow: 0 0 0 3px rgba(30, 77, 130, 0.14);
      }
      .td-ai-send-btn {
        height: 44px;
        padding: 0 20px;
        border: none;
        border-radius: 10px;
        background: var(--brand-primary, #0f2b4c);
        color: #ffffff;
        font-size: 14px;
        font-weight: 700;
        flex-shrink: 0;
      }
      .td-ai-send-btn:hover { background: var(--brand-secondary, #1e4d82); }
      .td-ai-send-btn:disabled { opacity: 0.6; cursor: not-allowed; }

      .td-ai-typing {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--text-muted, #64748b);
      }
      @media (max-width: 680px) {
        .td-ai-res-grid { grid-template-columns: 1fr; }
        .td-ai-chat-box { height: 90vh; }
        .td-ai-msg { max-width: 98%; }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureDom() {
    if (document.getElementById("tdAiAuthBackdrop")) return;
    injectStyles();

    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <!-- 融合出版综合服务平台身份验证弹窗 -->
      <div class="td-ai-backdrop" id="tdAiAuthBackdrop" role="dialog" aria-modal="true" aria-labelledby="tdAiAuthTitle">
        <div class="td-ai-auth-box">
          <div class="td-ai-auth-head">
            <h3 id="tdAiAuthTitle">✦ 登录融合出版综合服务平台</h3>
            <button type="button" class="btn-close-modal" id="tdAiAuthClose" aria-label="关闭">×</button>
          </div>
          <div class="td-ai-auth-body">
            <div class="td-ai-provider-card">
              <div class="td-ai-provider-badge" aria-hidden="true">🔐</div>
              <div>
                <div style="font-size:13.5px;font-weight:700;color:var(--brand-primary,#0f2b4c);">融合出版综合服务平台账号登录</div>
                <div style="font-size:12px;color:var(--text-secondary,#4a5568);margin-top:2px;">请使用融合出版综合服务平台账号登录，开启 AI 智能检索对话。</div>
              </div>
            </div>
            <form id="tdAiAuthForm">
              <div class="td-ai-field">
                <label for="tdAiAuthUser">平台账号</label>
                <input type="text" id="tdAiAuthUser" value="tdpress_reader" required />
              </div>
              <div class="td-ai-field">
                <label for="tdAiAuthPass">密码</label>
                <input type="password" id="tdAiAuthPass" value="123456" required />
              </div>
              <div class="td-ai-auth-foot">
                <button type="button" class="btn-outline" id="tdAiAuthCancel">取消</button>
                <button type="submit" class="btn-primary" id="tdAiAuthSubmit">登录并开启 AI 检索</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- AI 对话式检索窗口 -->
      <div class="td-ai-backdrop" id="tdAiChatBackdrop" role="dialog" aria-modal="true" aria-labelledby="tdAiChatTitle">
        <div class="td-ai-chat-box">
          <div class="td-ai-chat-head">
            <div class="td-ai-head-left">
              <div class="td-ai-avatar" aria-hidden="true">✦</div>
              <div>
                <div class="td-ai-head-title" id="tdAiChatTitle">AI 智能检索助手</div>
                <div class="td-ai-head-sub">
                  <span class="td-ai-status-dot"></span>
                  <span id="tdAiAuthBadge">融合出版综合服务平台已登录</span>
                </div>
              </div>
            </div>
            <div class="td-ai-head-actions">
              <button type="button" class="td-ai-head-btn" id="tdAiClearBtn">清空对话</button>
              <button type="button" class="td-ai-head-btn" id="tdAiLogoutBtn">退出登录</button>
              <button type="button" class="td-ai-close-btn" id="tdAiChatClose" aria-label="关闭对话框">×</button>
            </div>
          </div>

          <div class="td-ai-messages" id="tdAiMessages" aria-live="polite"></div>

          <div class="td-ai-quick-bar" id="tdAiQuickBar" aria-label="示例提问">
            <span style="font-size:11.5px;color:var(--text-muted,#64748b);white-space:nowrap;font-weight:600;">试着这样问：</span>
            ${QUICK_PROMPTS.map(q => `<button type="button" class="td-ai-quick-chip" data-q="${q}">${q}</button>`).join("")}
          </div>

          <form class="td-ai-input-bar" id="tdAiChatForm">
            <textarea
              id="tdAiInput"
              class="td-ai-textarea"
              rows="1"
              placeholder="例如：我要找高铁相关的书和数字产品，或推荐铁路劳动安全警示教学片..."
            ></textarea>
            <button type="submit" class="td-ai-send-btn" id="tdAiSendBtn">发送</button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    // Bind events
    const authBackdrop = document.getElementById("tdAiAuthBackdrop");
    const chatBackdrop = document.getElementById("tdAiChatBackdrop");

    const closeAuth = () => authBackdrop.classList.remove("open");
    const closeChat = () => chatBackdrop.classList.remove("open");

    document.getElementById("tdAiAuthClose").addEventListener("click", closeAuth);
    document.getElementById("tdAiAuthCancel").addEventListener("click", closeAuth);
    document.getElementById("tdAiChatClose").addEventListener("click", closeChat);

    authBackdrop.addEventListener("click", e => { if (e.target === authBackdrop) closeAuth(); });
    chatBackdrop.addEventListener("click", e => { if (e.target === chatBackdrop) closeChat(); });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeAuth();
        closeChat();
      }
    });

    document.getElementById("tdAiAuthForm").addEventListener("submit", e => {
      e.preventDefault();
      const user = document.getElementById("tdAiAuthUser").value.trim() || "tdpress_reader";
      const btn = document.getElementById("tdAiAuthSubmit");
      btn.disabled = true;
      btn.textContent = "正在登录...";

      setTimeout(() => {
        setAuthState({
          user,
          token: "sso_" + Math.random().toString(36).slice(2, 10),
          authedAt: Date.now()
        });
        btn.disabled = false;
        btn.textContent = "登录并开启 AI 检索";
        closeAuth();
        openChatWindow(pendingQuery);
        pendingQuery = "";
        const notify = window.tdShowToast || window.showToast;
        if (notify) notify(`欢迎回来，${user}`);
      }, 420);
    });

    document.getElementById("tdAiClearBtn").addEventListener("click", () => {
      resetWelcomeMessage();
    });

    document.getElementById("tdAiLogoutBtn").addEventListener("click", () => {
      setAuthState(null);
      closeChat();
      const notify = window.tdShowToast || window.showToast;
      if (notify) notify("已退出登录");
    });

    document.getElementById("tdAiQuickBar").addEventListener("click", e => {
      const chip = e.target.closest(".td-ai-quick-chip");
      if (!chip) return;
      submitUserPrompt(chip.dataset.q);
    });

    const inputEl = document.getElementById("tdAiInput");
    inputEl.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        document.getElementById("tdAiChatForm").requestSubmit();
      }
    });

    document.getElementById("tdAiChatForm").addEventListener("submit", e => {
      e.preventDefault();
      const text = inputEl.value.trim();
      if (!text) return;
      inputEl.value = "";
      submitUserPrompt(text);
    });
  }

  function getBooksPool() {
    if (Array.isArray(window.TD_BOOKS) && window.TD_BOOKS.length) return window.TD_BOOKS;
    return [
      { id: 1, title: "复兴号中国标准动车组总体技术（第2版）", author: "张波 王建国", isbn: "978-7-113-30121-4", pubDate: "2026-10-15", price: 128, cat: "铁路专业", subCat: "机车车辆", series: "中国高速铁路核心技术丛书", intro: "复兴号高速铁路动车组总体架构与智能运维技术。" },
      { id: 2, title: "中国高速铁路工程建设标准汇编（2026版）", author: "国铁集团工程管理中心", isbn: "978-7-113-30188-7", pubDate: "2026-09-20", price: 168, cat: "标准规范", subCat: "建设标准", series: "铁路工程建设标准丛书", intro: "高速铁路设计、施工、质量验收核心标准条文。" },
      { id: 4, title: "高速铁路列控系统原理与运维实务（CTCS-3）", author: "赵志勇", isbn: "978-7-113-30204-4", pubDate: "2026-11-02", price: 68, cat: "教材", subCat: "高职教材", series: "铁道信号精品教材", intro: "轨道交通信号与控制专业教材与列控运维。" },
      { id: 5, title: "七十五载铁道印记：中国铁路发展史图鉴", author: "中国铁道出版社编委会", isbn: "978-7-113-30255-6", pubDate: "2026-10-01", price: 158, cat: "大众", subCat: "铁道文化", series: "建社75周年纪念图书", intro: "建社75周年中国铁路历史文化与珍贵影像图鉴。" },
      { id: 7, title: "城市轨道交通牵引供电系统（高职规划教材）", author: "周海涛", isbn: "978-7-113-30041-5", pubDate: "2026-07-10", price: 46, cat: "教材", subCat: "高职教材", series: "职业教育轨道交通教材", intro: "城市轨道交通牵引供电与数字微课教材。" },
      { id: 10, title: "高速铁路无砟轨道精调与病害整治", author: "胡建军", isbn: "978-7-113-29701-9", pubDate: "2026-05-14", price: 49, cat: "铁路专业", subCat: "工务工程", series: "工务养护实操指南", intro: "高速铁路无砟轨道精密测量与工务养护实操。" },
      { id: 11, title: "智能铁路数字孪生与BIM工程应用", author: "吴晓明 杨帆", isbn: "978-7-113-30110-8", pubDate: "2026-04-28", price: 79, cat: "铁路专业", subCat: "信息通信", series: "智能铁路前沿丛书", intro: "智能高铁BIM建模与数字孪生运维实践。" },
      { id: 12, title: "铁路通信5G-R专网架构与工程实践", author: "徐志伟", isbn: "978-7-113-30233-4", pubDate: "2026-11-11", price: 86, cat: "铁路专业", subCat: "信息通信", series: "新一代铁路通信丛书", intro: "铁路5G-R专网架构与通信工程实践。" }
    ];
  }

  function getDigitalPool() {
    if (Array.isArray(window.TD_DIGITAL_PRODUCTS) && window.TD_DIGITAL_PRODUCTS.length) return window.TD_DIGITAL_PRODUCTS;
    return [
      { id: 111, title: "中国高速铁路知识图谱数据库（信创版）", author: "中国铁道出版社数字出版中心", isbn: "9787894986102", mediaType: "电子", cat: "铁路", subCat: "知识服务", price: 6800, series: "中国铁路融合出版重点数字产品", intro: "高速铁路工务、电务、机务知识图谱数据库。" },
      { id: 102, title: "触电伤害典型案例", author: "中国铁路兰州局集团有限公司供电部", isbn: "9787887123473", mediaType: "音像", cat: "铁路", subCat: "劳动安全", price: 1980, series: "电气化铁路劳动安全典型事故视频警示教育片", intro: "电气化铁路劳动安全触电伤害典型事故视频警示教学片。" },
      { id: 103, title: "安全带使用不当典型案例", author: "中国铁路兰州局集团有限公司供电部", isbn: "9787887123480", mediaType: "音像", cat: "铁路", subCat: "劳动安全", price: 1980, series: "电气化铁路劳动安全典型事故视频警示教育片", intro: "高空作业安全带使用不当警示教育片。" },
      { id: 112, title: "复兴号动车组三维交互数字教材", author: "张波 李明华", isbn: "9787894986126", mediaType: "电子", cat: "教材", subCat: "高职数字教材", price: 88, series: "职业教育轨道交通融媒体数字教材", intro: "复兴号动车组3D模型与轨道交通数字教材。" },
      { id: 113, title: "高速铁路列控系统实训仿真数字课程包", author: "赵志勇", isbn: "9787894986140", mediaType: "电子", cat: "教材", subCat: "本科/职教课程", price: 360, series: "轨道交通信号与控制精品数字资源", intro: "CTCS-3列控系统仿真数字课程与实训题库。" },
      { id: 114, title: "七十五载铁道印记：中国铁路影像电子画册", author: "中国铁道出版社编委会", isbn: "9787894986164", mediaType: "电子", cat: "大众", subCat: "铁道文化", price: 68, series: "建社75周年纪念数字出版物", intro: "建社75周年铁路历史影像与文化互动电子画册。" },
      { id: 101, title: "精确测量仪测量作业", author: "中国国家铁路集团有限公司工电部", isbn: "9787887123411", mediaType: "音像", cat: "铁路", subCat: "工务工程", price: 1680, series: "高速铁路工务单项作业系列教学片", intro: "高速铁路工务精密测量作业高清教学片。" }
    ];
  }

  /* 模拟第三方 AI 语义检索接口：意图拆词 + 图书/数字产品双通道召回 */
  function queryThirdPartyAiApi(prompt) {
    const raw = prompt.toLowerCase();
    const topicMap = [
      { keys: ["高铁", "高速铁路", "复兴号", "动车"], expand: ["高铁", "高速铁路", "复兴号", "动车"] },
      { keys: ["安全", "触电", "警示", "安全带", "碰撞", "应急", "教学片"], expand: ["安全", "触电", "警示", "安全带", "应急", "教学片"] },
      { keys: ["教材", "高职", "院校", "课程", "轨交", "轨道交通"], expand: ["教材", "高职", "课程", "轨道交通", "列控"] },
      { keys: ["标准", "规范", "建设标准", "验收"], expand: ["标准", "规范", "建设标准"] },
      { keys: ["工务", "钢轨", "轨枕", "道岔", "测量", "无砟"], expand: ["工务", "钢轨", "轨枕", "测量", "无砟"] },
      { keys: ["文化", "75周年", "风景", "摄影", "画册", "大众", "历史"], expand: ["75周年", "七十五", "风景", "文化", "大众", "画册"] },
      { keys: ["通信", "5g", "bim", "数字孪生", "智能", "图谱"], expand: ["5g", "bim", "数字孪生", "智能", "图谱", "信息通信"] },
      { keys: ["桥梁", "冻土", "青藏", "重载", "大秦"], expand: ["桥梁", "冻土", "青藏", "重载", "大秦"] },
      { keys: ["音像", "视频", "光盘"], expand: ["音像", "教学片", "警示"] },
      { keys: ["电子", "电子书", "数据库"], expand: ["电子", "数据库", "数字教材", "有声"] }
    ];

    const tokens = new Set();
    topicMap.forEach(t => {
      if (t.keys.some(k => raw.includes(k))) {
        t.expand.forEach(e => tokens.add(e));
      }
    });

    // Extract clean fallback keywords if user typed specific words
    const cleaned = raw
      .replace(/我要找|我想找|请帮我找|帮我找|帮我推荐|推荐一下|推荐|查找|搜索|有没有|关于|相关的|类型的|方面的|的书|图书|书籍|和|与|及|吗|？|\?|。|，/g, " ")
      .trim()
      .split(/\s+/)
      .filter(w => w.length >= 2);
    cleaned.forEach(w => tokens.add(w));

    const kwList = Array.from(tokens);
    const scoreItem = (hay) => {
      const h = hay.toLowerCase();
      let s = 0;
      kwList.forEach(k => { if (h.includes(k)) s += 1; });
      return s;
    };

    const books = getBooksPool()
      .map(b => ({ item: b, score: scoreItem(`${b.title} ${b.author} ${b.cat} ${b.subCat || ""} ${b.series || ""} ${b.intro || ""} ${b.isbn}`) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(x => x.item);

    const digitals = getDigitalPool()
      .map(d => ({ item: d, score: scoreItem(`${d.title} ${d.author} ${d.mediaType} ${d.cat} ${d.subCat || ""} ${d.series || ""} ${d.intro || ""} ${d.isbn}`) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(x => x.item);

    return { books, digitals, keywords: kwList.slice(0, 4) };
  }

  function appendMessage(role, htmlContent) {
    const stream = document.getElementById("tdAiMessages");
    const row = document.createElement("div");
    row.className = `td-ai-msg ${role}`;
    row.innerHTML = `
      <div class="td-ai-msg-icon" aria-hidden="true">${role === "bot" ? "✦" : "我"}</div>
      <div class="td-ai-bubble">${htmlContent}</div>
    `;
    stream.appendChild(row);
    stream.scrollTop = stream.scrollHeight;
    return row;
  }

  function resetWelcomeMessage() {
    const stream = document.getElementById("tdAiMessages");
    const auth = getAuthState();
    stream.innerHTML = "";
    appendMessage("bot", `
      <div>您好${auth ? `，<strong>${auth.user}</strong>` : ""}！欢迎使用<strong>中国铁道出版社融合出版综合服务平台 AI 智能检索助手</strong>。</div>
      <div style="margin-top:6px;color:var(--text-secondary,#4a5568);">
        请直接输入您想查找的主题或关键词（例如“我要找高铁相关的书”或“推荐铁路劳动安全警示教学片”），我将为您精准推荐相关<strong>图书</strong>与<strong>数字产品</strong>。
      </div>
    `);
  }

  function submitUserPrompt(prompt) {
    const safePrompt = prompt.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    appendMessage("user", safePrompt);

    const sendBtn = document.getElementById("tdAiSendBtn");
    sendBtn.disabled = true;

    const loadingRow = appendMessage("bot", `<span class="td-ai-typing">⏳ 正在为您检索相关图书与数字产品...</span>`);

    setTimeout(() => {
      const res = queryThirdPartyAiApi(prompt);
      const total = res.books.length + res.digitals.length;

      let html = "";
      if (total === 0) {
        html = `
          <div>暂未找到与“<strong>${safePrompt}</strong>”直接匹配的图书或数字产品。</div>
          <div style="margin-top:10px;padding:12px 14px;border-radius:8px;background:var(--brand-tint,#eef4fa);border:1px solid rgba(30,77,130,0.2);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div style="font-size:12.5px;color:var(--text-secondary,#4a5568);">
              您可以前往<strong>融合出版综合服务平台</strong>探索更多专业文献与知识资源。
            </div>
            <a href="digital-platform-detail.html?id=digital-pub-platform" class="btn-primary" style="padding:6px 12px;font-size:12px;">前往融合出版综合服务平台 ↗</a>
          </div>
        `;
      } else {
        html = `<div>为您找到以下 <strong>${res.books.length} 种图书</strong> 与 <strong>${res.digitals.length} 种数字产品</strong>，点击可查看详情：</div>`;

        if (res.books.length > 0) {
          html += `
            <div class="td-ai-res-section">
              <div class="td-ai-res-heading">
                <span>📘 推荐图书（${res.books.length}）</span>
                <a href="books.html" style="font-weight:600;color:var(--brand-secondary,#1e4d82);">进入图书商城 →</a>
              </div>
              <div class="td-ai-res-grid">
                ${res.books.map(b => `
                  <a class="td-ai-res-card" href="book-detail.html?id=${b.id}">
                    <div class="td-ai-res-badges">
                      <span class="td-ai-badge book">图书</span>
                      <span style="color:var(--text-muted,#64748b);">${b.cat}</span>
                    </div>
                    <div class="td-ai-res-title">${b.title}</div>
                    <div class="td-ai-res-meta">
                      <span>${b.author}</span>
                      <span class="td-ai-res-price">¥${Number(b.price).toFixed(2)}</span>
                    </div>
                  </a>
                `).join("")}
              </div>
            </div>
          `;
        }

        if (res.digitals.length > 0) {
          html += `
            <div class="td-ai-res-section">
              <div class="td-ai-res-heading">
                <span>💿 推荐数字产品（${res.digitals.length}）</span>
                <a href="digital-products.html" style="font-weight:600;color:var(--brand-secondary,#1e4d82);">进入数字产品 →</a>
              </div>
              <div class="td-ai-res-grid">
                ${res.digitals.map(d => `
                  <a class="td-ai-res-card" href="digital-product-detail.html?id=${d.id}">
                    <div class="td-ai-res-badges">
                      <span class="td-ai-badge digital">数字产品 · ${d.mediaType}</span>
                      <span style="color:var(--text-muted,#64748b);">${d.cat}</span>
                    </div>
                    <div class="td-ai-res-title">${d.title}</div>
                    <div class="td-ai-res-meta">
                      <span>${d.subCat || d.author}</span>
                      <span class="td-ai-res-price">¥${Number(d.price).toFixed(2)}</span>
                    </div>
                  </a>
                `).join("")}
              </div>
            </div>
          `;
        }

        html += `
          <div class="td-ai-api-foot">
            <span>由融合出版综合服务平台提供支持</span>
          </div>
        `;
      }

      loadingRow.querySelector(".td-ai-bubble").innerHTML = html;
      const stream = document.getElementById("tdAiMessages");
      stream.scrollTop = stream.scrollHeight;
      sendBtn.disabled = false;
    }, 520);
  }

  let pendingQuery = "";

  function openChatWindow(initialQuery) {
    ensureDom();
    const auth = getAuthState();
    document.getElementById("tdAiAuthBadge").textContent = auth
      ? `融合出版综合服务平台 · ${auth.user}`
      : "融合出版综合服务平台已登录";

    const stream = document.getElementById("tdAiMessages");
    if (!stream.children.length) {
      resetWelcomeMessage();
    }
    document.getElementById("tdAiChatBackdrop").classList.add("open");
    setTimeout(() => document.getElementById("tdAiInput").focus(), 60);

    if (initialQuery && initialQuery.trim()) {
      submitUserPrompt(initialQuery.trim());
    }
  }

  window.tdOpenAiChat = function (initialQuery) {
    ensureDom();
    const auth = getAuthState();
    if (!auth) {
      pendingQuery = (initialQuery || "").trim();
      document.getElementById("tdAiAuthBackdrop").classList.add("open");
      return;
    }
    openChatWindow(initialQuery);
  };
})();
