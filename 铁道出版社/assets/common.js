/* =========================================================
   中国铁道出版社官网改版原型 — 共享数据、主题同步与头尾组件
   ========================================================= */
window.TD_BOOKS = [
  { id: 1, title: "复兴号中国标准动车组总体技术（第2版）", author: "张波 王建国", isbn: "978-7-113-30121-4", pubDate: "2026-10-15", price: 128, cat: "铁路专业", subCat: "机车车辆", binding: "精装", ebook: true, award: true, featured: true, isNew: true, weight: 500, series: "中国高速铁路核心技术丛书", lang: "中文", pages: 486, intro: "系统阐述复兴号中国标准动车组的总体架构、车体轻量化设计、牵引与制动系统、网络控制及智能运维技术，凝聚我国高铁自主创新最新成果。" },
  { id: 2, title: "中国高速铁路工程建设标准汇编（2026版）", author: "国铁集团工程管理中心", isbn: "978-7-113-30188-7", pubDate: "2026-09-20", price: 168, cat: "标准规范", subCat: "建设标准", binding: "精装", ebook: true, award: true, featured: true, isNew: true, weight: 500, series: "铁路工程建设标准丛书", lang: "中文", pages: 620, intro: "全面收录最新现行高速铁路设计、施工、质量验收核心标准条文与强制性规定，是铁路建设、监理与设计单位权威工具书。" },
  { id: 3, title: "青藏铁路多年冻土工程长期监测与维护", author: "李明华 陈志强", isbn: "978-7-113-29876-4", pubDate: "2026-08-12", price: 98, cat: "铁路专业", subCat: "工务工程", binding: "精装", ebook: false, award: true, featured: true, isNew: true, weight: 500, series: "国家出版基金项目", lang: "中文", pages: 392, intro: "依托青藏铁路二十年长期冻土观测数据，总结热棒路基、片石通风路基及桥梁桩基稳定性维护的关键成套技术。" },
  { id: 4, title: "高速铁路列控系统原理与运维实务（CTCS-3）", author: "赵志勇", isbn: "978-7-113-30204-4", pubDate: "2026-11-02", price: 68, cat: "教材", subCat: "高职教材", binding: "平装", ebook: true, award: false, featured: true, isNew: true, weight: 100, series: "铁道信号精品教材", lang: "中文", pages: 318, intro: "面向轨道交通信号与控制专业师生及电务段一线技术人员，结合典型故障案例讲解CTCS-3级列控车载与地面设备运维要点。" },
  { id: 5, title: "七十五载铁道印记：中国铁路发展史图鉴", author: "中国铁道出版社编委会", isbn: "978-7-113-30255-6", pubDate: "2026-10-01", price: 158, cat: "大众", subCat: "铁道文化", binding: "精装", ebook: true, award: true, featured: true, isNew: true, weight: 100, series: "建社75周年纪念图书", lang: "中文", pages: 412, intro: "值中国铁道出版社建社75周年之际推出，甄选珍贵历史影像与经典出版文献，全景呈现新中国铁路波澜壮阔的奋斗史诗。" },
  { id: 6, title: "大秦铁路重载运输成套技术创新与应用", author: "刘伟 孙立新", isbn: "978-7-113-29510-7", pubDate: "2025-11-18", price: 115, cat: "铁路专业", subCat: "运输组织", binding: "精装", ebook: false, award: true, featured: true, isNew: false, weight: 0, series: "重载铁路技术丛书", lang: "中文", pages: 440, intro: "深入解析2万吨重载组合列车操纵、同步制动、轮轨关系及重载线路强化养护成套技术体系。" },
  { id: 7, title: "城市轨道交通牵引供电系统（高职规划教材）", author: "周海涛", isbn: "978-7-113-30041-5", pubDate: "2026-07-10", price: 46, cat: "教材", subCat: "高职教材", binding: "平装", ebook: true, award: false, featured: true, isNew: true, weight: 0, series: "职业教育轨道交通教材", lang: "中文", pages: 276, intro: "配套在线数字微课与三维设备模型，系统介绍城轨变电所、接触网与杂散电流防护等岗位核心知识。" },
  { id: 8, title: "铁路桥梁抗震设计与减隔震技术指南", author: "王立峰", isbn: "978-7-113-29912-9", pubDate: "2026-06-22", price: 89, cat: "铁路专业", subCat: "桥梁工程", binding: "精装", ebook: true, award: false, featured: true, isNew: true, weight: 0, series: "桥梁工程前沿丛书", lang: "中文", pages: 356, intro: "针对高烈度地震区大跨度铁路桥梁设计难点，提供减隔震支座选型、非线性动力分析及工程算例。" },
  { id: 9, title: "我的铁路风景：新时代中国铁路摄影精选", author: "国铁集团宣传部", isbn: "978-7-113-30219-8", pubDate: "2026-09-05", price: 88, cat: "大众", subCat: "铁道文化", binding: "精装", ebook: false, award: false, featured: true, isNew: true, weight: 0, series: "铁路文化精品系列", lang: "中文", pages: 248, intro: "精选全路“我的铁路风景”主题活动获奖摄影力作，定格雪域天路、江南水乡与复兴号飞驰的动人瞬间。" },
  { id: 10, title: "高速铁路无砟轨道精调与病害整治", author: "胡建军", isbn: "978-7-113-29701-9", pubDate: "2026-05-14", price: 49, cat: "铁路专业", subCat: "工务工程", binding: "平装", ebook: true, award: false, featured: true, isNew: true, weight: 0, series: "工务养护实操指南", lang: "中文", pages: 294, intro: "详解CRTS I/II/III型板式无砟轨道几何状态精密测量、扣件调整及砂浆层修补工艺。" },
  { id: 11, title: "智能铁路数字孪生与BIM工程应用", author: "吴晓明 杨帆", isbn: "978-7-113-30110-8", pubDate: "2026-04-28", price: 79, cat: "铁路专业", subCat: "信息通信", binding: "平装", ebook: true, award: false, featured: true, isNew: true, weight: 0, series: "智能铁路前沿丛书", lang: "中文", pages: 342, intro: "结合京张、京雄智能高铁示范工程，全面阐述铁路全生命周期BIM建模、GIS融合与数字孪生运维平台实践。" },
  { id: 12, title: "铁路通信5G-R专网架构与工程实践", author: "徐志伟", isbn: "978-7-113-30233-4", pubDate: "2026-11-11", price: 86, cat: "铁路专业", subCat: "信息通信", binding: "精装", ebook: true, award: false, featured: true, isNew: true, weight: 0, series: "新一代铁路通信丛书", lang: "中文", pages: 368, intro: "深入剖析铁路新一代移动通信系统5G-R频谱规划、核心网冗余架构、沿线无线覆盖及列控业务承载测试方法。" }
];

window.TD_NEWS = [
  { id: 1, cat: "internal", catName: "社内资讯", title: "中国铁道出版社建社75周年高质量出版成果展在京开幕", summary: "集中展示1951年建社以来在铁路科技、行业标准与大众文化领域推出的千余种代表性精品力作，全面呈现七十五载薪火相传的出版担当。", date: "2026-11-28", top: true, img: "assets/news-exhibition.jpg" },
  { id: 2, cat: "internal", catName: "社内资讯", title: "官网及融合出版平台全面信创化升级项目顺利通过阶段评审", summary: "基于银河麒麟操作系统、达梦数据库与国产中间件的新一代官网完成架构验证，计划于2027年上半年正式上线运行。", date: "2026-11-22", top: false, img: "assets/hero-digital.jpg" },
  { id: 3, cat: "anniversary", catName: "75周年专题", title: "《七十五载铁道印记》首发式暨铁路科技出版高质量发展座谈会召开", summary: "多位铁路院士、行业专家与老中青三代出版人齐聚一堂，共同回顾人民铁道出版事业75年光辉历程。", date: "2026-11-19", top: true, img: "assets/hero-75th.jpg" },
  { id: 4, cat: "scenery", catName: "我的铁路风景", title: "“我的铁路风景”年度优秀摄影与征文作品评审结果揭晓", summary: "共收到来自全路职工与社会读者投稿1.2万余件，一二三等奖及优秀组织奖作品已在官网专题集中展播。", date: "2026-11-08", top: true, img: "assets/news-scenery.jpg" },
  { id: 5, cat: "railway", catName: "铁路资讯", title: "全国铁路营业里程再创新高，高铁网覆盖97%以上50万人口城市", summary: "多项重大铁路工程高质量开通运营，复兴号动车组持续领跑世界高速铁路技术前沿。", date: "2026-11-26", top: true, img: "assets/news-railway.jpg" },
  { id: 6, cat: "railway", catName: "铁路资讯", title: "国铁集团印发2026年铁路科技标准与数字化转型工作要点", summary: "加快推进智能建造、智能装备与铁路专网信创替代，完善行业技术标准体系供给。", date: "2026-11-18", top: false, img: "assets/hero-hsr.jpg" },
  { id: 7, cat: "publish", catName: "出版资讯", title: "2026全国科技出版融合发展大会聚焦AI知识服务与信创底座建设", summary: "业内专家围绕专业出版社元数据治理、大模型垂直检索与版权资产盘活展开深度研讨。", date: "2026-11-25", top: true, img: "assets/news-publish.jpg" },
  { id: 8, cat: "publish", catName: "出版资讯", title: "职业教育数字教材国家标准解读培训会在北京顺利举办", summary: "围绕融媒体教材交互规范、多终端自适应阅读与信创安全要求进行系统培训。", date: "2026-11-05", top: false, img: "assets/news-exhibition.jpg" }
];

window.tdGetBookCoverImg = function(b) {
  if (b.series && b.series.includes("75周年")) return "assets/hero-75th.jpg";
  if (b.cat === "标准规范") return "assets/news-publish.jpg";
  if (b.cat === "大众") return "assets/news-scenery.jpg";
  if (b.cat === "教材") return "assets/news-exhibition.jpg";
  return b.id % 2 === 0 ? "assets/news-railway.jpg" : "assets/hero-hsr.jpg";
};

window.tdShowToast = function(msg) {
  let el = document.getElementById("tdToast");
  if (!el) {
    el = document.createElement("div");
    el.id = "tdToast";
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 3000);
};

window.tdApplyTheme = function(val, silent) {
  document.documentElement.setAttribute("data-theme", val);
  localStorage.setItem("tdpress_theme", val);
  const sel = document.getElementById("tdThemeSelect");
  if (sel) sel.value = val;
  if (!silent && sel) {
    tdShowToast("已切换全站皮肤：" + sel.selectedOptions[0].text);
  }
};

window.tdInitChrome = function(activeKey) {
  const savedTheme = localStorage.getItem("tdpress_theme") || "default";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const headerMount = document.getElementById("siteHeaderMount");
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div class="top-bar-left">
            <span class="badge-75">建社75周年 · 1951–2026</span>
            <span>中国国家铁路集团有限公司直属中央级科技出版社</span>
          </div>
          <div class="top-bar-right">
            <a class="top-link" href="about.html#submit">图书投稿</a>
            <a class="top-link" href="about.html#feedback">意见反馈</a>
            <a class="top-link" href="about-jobs.html">招贤纳士</a>
          </div>
        </div>
      </div>
      <aside class="proto-float-dock" id="tdProtoDock" aria-label="原型皮肤演示悬浮层">
        <button type="button" class="proto-dock-tab" id="tdProtoDockToggle" aria-expanded="false">⚙ 皮肤演示</button>
        <div class="proto-dock-panel">
          <div class="proto-dock-head">
            <span class="proto-dock-title">全站主题皮肤演示</span>
            <button type="button" class="btn-close-modal" style="width:24px;height:24px;font-size:14px;" id="tdProtoDockClose" aria-label="收起悬浮层">×</button>
          </div>
          <div class="proto-dock-note">原型评审辅助控件，非前台网站正文内容（实际由后台配置生效）。</div>
          <div class="proto-dock-group">
            <label for="tdThemeSelect">界面皮肤</label>
            <select id="tdThemeSelect">
              <option value="default">铁道蓝（默认）</option>
              <option value="anniversary">庆典红（节假日）</option>
              <option value="editorial">雅致金（书香）</option>
              <option value="mourning">公祭置灰</option>
            </select>
          </div>
        </div>
      </aside>
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo">
            <img src="assets/logo-emblem.png" alt="中国铁道出版社社标" class="logo-emblem" />
            <div>
              <div class="logo-text-cn">中国铁道出版社</div>
              <div class="logo-text-en">China Railway Publishing House Co., Ltd.</div>
            </div>
          </a>
          <nav class="main-nav" aria-label="主栏目导航">
            <div class="nav-item"><a href="index.html" class="nav-trigger ${activeKey === 'home' ? 'active' : ''}">首页</a></div>
            <div class="nav-item">
              <a href="company-intro.html" class="nav-trigger ${activeKey === 'company' ? 'active' : ''}">公司概况 ▾</a>
              <div class="nav-dropdown">
                <a href="company-intro.html">公司介绍</a>
                <a href="company-org.html">组织结构</a>
                <a href="company-qual.html">企业资质</a>
                <a href="company-awards.html">获奖情况</a>
                <a href="company-events.html">出版社活动</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="news.html" class="nav-trigger ${activeKey === 'news' ? 'active' : ''}">动态资讯 ▾</a>
              <div class="nav-dropdown">
                <a href="news.html?cat=internal">社内资讯</a>
                <a href="news.html?cat=railway">铁路资讯</a>
                <a href="news.html?cat=publish">出版资讯</a>
                <a href="news.html?cat=anniversary">75周年专题</a>
                <a href="news.html?cat=scenery">我的铁路风景</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="books.html" class="nav-trigger ${activeKey === 'books' ? 'active' : ''}">图书 ▾</a>
              <div class="nav-dropdown">
                <a href="books.html?tab=featured">图书商城</a>
                <a href="books.html?section=catalog">书目下载</a>
                <a href="book-reviews.html">书评书荐</a>
                <a href="book-monthly.html">月度好书</a>
                <a href="book-awards.html">国奖图书</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="digital-products.html" class="nav-trigger ${activeKey === 'digital' ? 'active' : ''}">数字出版 ▾</a>
              <div class="nav-dropdown">
                <a href="digital-products.html">数字产品</a>
                <a href="digital-platforms.html">服务平台</a>
                <a href="https://www.51eds.com/tdjy/shiro/index.action" target="_blank" rel="noopener noreferrer">铁道教育 ↗</a>
                <a href="https://tljsbz.com/front/goNewIndex" target="_blank" rel="noopener noreferrer">建设标准 ↗</a>
                <a href="https://biaozhun.tdpress.com/" target="_blank" rel="noopener noreferrer">技术标准 ↗</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="about.html#location" class="nav-trigger ${activeKey === 'about' ? 'active' : ''}">关于我们 ▾</a>
              <div class="nav-dropdown">
                <a href="about.html#location">公司位置</a>
                <a href="about-contact.html">联系方式</a>
                <a href="about.html#feedback">意见反馈</a>
                <a href="about-jobs.html">招贤纳士</a>
                <a href="about.html#submit">图书投稿</a>
              </div>
            </div>
          </nav>
          <button type="button" class="btn-ai-entry" onclick="tdLaunchAiChat()">✦ AI智能检索</button>
          <button type="button" class="btn-mobile-menu" id="tdMobileMenuBtn" aria-label="打开菜单">☰ 菜单</button>
        </div>
      </header>
      <div class="mobile-drawer-backdrop" id="tdMobileBackdrop"></div>
      <div class="mobile-drawer" id="tdMobileDrawer" aria-label="移动端菜单">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--border-light);">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="assets/logo-emblem.png" alt="" style="width:26px;height:26px;object-fit:contain;" />
            <strong style="color:var(--brand-primary);font-size:15.5px;">中国铁道出版社</strong>
          </div>
          <button type="button" class="btn-close-modal" id="tdCloseMobileBtn" aria-label="关闭菜单">×</button>
        </div>
        <nav class="m-nav-list" aria-label="移动端栏目导航">
          <div class="m-nav-group">
            <a href="index.html" class="m-nav-link ${activeKey === 'home' ? 'active' : ''}">首页</a>
          </div>
          <div class="m-nav-group ${activeKey === 'company' ? 'expanded' : ''}">
            <button type="button" class="m-nav-link ${activeKey === 'company' ? 'active' : ''}" onclick="this.parentElement.classList.toggle('expanded')"><span>公司概况</span><span class="m-nav-arrow">▾</span></button>
            <div class="m-sub-list">
              <a href="company-intro.html">公司介绍</a>
              <a href="company-org.html">组织结构</a>
              <a href="company-qual.html">企业资质</a>
              <a href="company-awards.html">获奖情况</a>
              <a href="company-events.html">出版社活动</a>
            </div>
          </div>
          <div class="m-nav-group ${activeKey === 'news' ? 'expanded' : ''}">
            <button type="button" class="m-nav-link ${activeKey === 'news' ? 'active' : ''}" onclick="this.parentElement.classList.toggle('expanded')"><span>动态资讯</span><span class="m-nav-arrow">▾</span></button>
            <div class="m-sub-list">
              <a href="news.html?cat=internal">社内资讯</a>
              <a href="news.html?cat=railway">铁路资讯</a>
              <a href="news.html?cat=publish">出版资讯</a>
              <a href="news.html?cat=anniversary">75周年专题</a>
              <a href="news.html?cat=scenery">我的铁路风景</a>
            </div>
          </div>
          <div class="m-nav-group ${activeKey === 'books' ? 'expanded' : ''}">
            <button type="button" class="m-nav-link ${activeKey === 'books' ? 'active' : ''}" onclick="this.parentElement.classList.toggle('expanded')"><span>图书</span><span class="m-nav-arrow">▾</span></button>
            <div class="m-sub-list">
              <a href="books.html?tab=featured">图书商城</a>
              <a href="books.html?section=catalog">书目下载</a>
              <a href="book-reviews.html">书评书荐</a>
              <a href="book-monthly.html">月度好书</a>
              <a href="book-awards.html">国奖图书</a>
            </div>
          </div>
          <div class="m-nav-group ${activeKey === 'digital' ? 'expanded' : ''}">
            <button type="button" class="m-nav-link ${activeKey === 'digital' ? 'active' : ''}" onclick="this.parentElement.classList.toggle('expanded')"><span>数字出版</span><span class="m-nav-arrow">▾</span></button>
            <div class="m-sub-list">
              <a href="digital-products.html">数字产品</a>
              <a href="digital-platforms.html">服务平台</a>
              <a href="https://www.51eds.com/tdjy/shiro/index.action" target="_blank" rel="noopener noreferrer">铁道教育 ↗</a>
              <a href="https://tljsbz.com/front/goNewIndex" target="_blank" rel="noopener noreferrer">建设标准 ↗</a>
              <a href="https://biaozhun.tdpress.com/" target="_blank" rel="noopener noreferrer">技术标准 ↗</a>
            </div>
          </div>
          <div class="m-nav-group ${activeKey === 'about' ? 'expanded' : ''}">
            <button type="button" class="m-nav-link ${activeKey === 'about' ? 'active' : ''}" onclick="this.parentElement.classList.toggle('expanded')"><span>关于我们</span><span class="m-nav-arrow">▾</span></button>
            <div class="m-sub-list">
              <a href="about.html#location">公司位置</a>
              <a href="about-contact.html">联系方式</a>
              <a href="about.html#feedback">意见反馈</a>
              <a href="about-jobs.html">招贤纳士</a>
              <a href="about.html#submit">图书投稿</a>
            </div>
          </div>
          <div style="padding-top:14px;">
            <button type="button" class="btn-ai-entry" style="width:100%;justify-content:center;" onclick="document.getElementById('tdMobileDrawer').classList.remove('open');document.getElementById('tdMobileBackdrop').classList.remove('open');tdLaunchAiChat()">✦ AI智能检索</button>
          </div>
        </nav>
      </div>
    `;
    const mBtn = document.getElementById("tdMobileMenuBtn");
    const mDrawer = document.getElementById("tdMobileDrawer");
    const mBack = document.getElementById("tdMobileBackdrop");
    const mClose = document.getElementById("tdCloseMobileBtn");
    const closeM = () => { mDrawer.classList.remove("open"); mBack.classList.remove("open"); };
    if (mBtn) mBtn.addEventListener("click", () => { mDrawer.classList.add("open"); mBack.classList.add("open"); });
    if (mBack) mBack.addEventListener("click", closeM);
    if (mClose) mClose.addEventListener("click", closeM);
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeM(); });
    const sel = document.getElementById("tdThemeSelect");
    if (sel) {
      sel.value = savedTheme;
      sel.addEventListener("change", e => tdApplyTheme(e.target.value));
    }
    const pDock = document.getElementById("tdProtoDock");
    const pToggle = document.getElementById("tdProtoDockToggle");
    const pClose = document.getElementById("tdProtoDockClose");
    if (pDock && pToggle) pToggle.addEventListener("click", () => pDock.classList.toggle("open"));
    if (pDock && pClose) pClose.addEventListener("click", () => pDock.classList.remove("open"));
  }

  const footerMount = document.getElementById("siteFooterMount");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer id="footer" class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="footer-brand">
                <img src="assets/logo-emblem.png" alt="中国铁道出版社社标" class="footer-brand-emblem" />
                <div>
                  <div class="footer-brand-name">中国铁道出版社有限公司</div>
                  <div class="footer-brand-sub">1951–2026 · 建社75周年 · 隶属中国国家铁路集团有限公司</div>
                </div>
              </div>
              <div class="footer-contact-list">
                <div class="footer-contact-item"><span class="footer-contact-label">社址：</span><span>北京市西城区右安门西街8号（邮编：100054）</span></div>
                <div class="footer-contact-item"><span class="footer-contact-label">热线：</span><span>010-51873124（工作日 08:30–17:00）</span></div>
                <div class="footer-contact-item"><span class="footer-contact-label">投稿：</span><span>tougao@tdpress.com</span></div>
                <div class="footer-contact-item"><span class="footer-contact-label">运维：</span><span>中国铁路数据中心集中部署</span></div>
              </div>
            </div>
            <div class="footer-col">
              <h4>核心栏目</h4>
              <ul>
                <li><a href="books.html">› 图书商城与高级检索</a></li>
                <li><a href="digital-products.html">› 数字产品与音像电子</a></li>
                <li><a href="digital-platforms.html">› 专业数字服务平台</a></li>
                <li><a href="news.html?cat=anniversary">› 建社75周年专题</a></li>
                <li><a href="news.html?cat=scenery">› “我的铁路风景”作品展</a></li>
                <li><a href="company-intro.html">› 公司概况与企业资质</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>读者与作者服务</h4>
              <ul>
                <li><a href="about.html#submit">› 在线图书投稿</a></li>
                <li><a href="about.html#feedback">› 读者意见反馈</a></li>
                <li><a href="books.html?section=catalog">› 季度书目下载</a></li>
                <li><a href="about-jobs.html">› 招贤纳士</a></li>
                <li><a href="javascript:void(0)" onclick="tdLaunchAiChat()">› AI 智能知识检索</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>直达平台与旗舰店</h4>
              <ul>
                <li><a href="https://www.51eds.com/tdjy/shiro/index.action" target="_blank" rel="noopener noreferrer">铁道教育平台 ↗</a></li>
                <li><a href="https://tljsbz.com/front/goNewIndex" target="_blank" rel="noopener noreferrer">建设标准平台 ↗</a></li>
                <li><a href="https://biaozhun.tdpress.com/" target="_blank" rel="noopener noreferrer">技术标准平台 ↗</a></li>
                <li><a href="javascript:void(0)" onclick="tdShowToast('跳转：京东官方旗舰店')">京东官方旗舰店 ↗</a></li>
                <li><a href="javascript:void(0)" onclick="tdShowToast('跳转：天猫官方旗舰店')">天猫官方旗舰店 ↗</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div class="footer-train-bg" aria-hidden="true">
          <svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg">
            <g class="cad-fine" stroke-width="1.1">
              <line x1="20" y1="212" x2="758" y2="306" /><line x1="48" y1="216" x2="660" y2="318" /><line x1="12" y1="226" x2="540" y2="318" />
              <line x1="180" y1="238" x2="225" y2="232" /><line x1="265" y1="252" x2="320" y2="245" /><line x1="365" y1="269" x2="435" y2="260" /><line x1="480" y1="289" x2="570" y2="278" />
            </g>
            <path class="cad-glow" d="M28 176 L278 72 C328 52 384 50 434 62 C504 78 584 128 634 176 C660 202 668 232 652 254 C634 278 574 286 502 276 L28 206 Z" />
            <path class="cad-main" stroke-width="2" d="M24 148 L268 68 C322 50 384 48 440 62 C512 80 590 130 638 180 C662 206 668 234 650 256 C632 278 574 286 500 276 L24 204" />
            <path class="cad-fine" stroke-width="1.2" d="M36 132 L276 58 C332 42 396 42 454 58 C516 76 580 118 622 162" />
            <path class="cad-fine" stroke-width="1" d="M42 162 L286 92 C340 78 402 82 464 106 C532 132 598 178 640 222" />
            <path class="cad-accent" stroke-width="2.6" d="M24 180 L306 144 C366 136 428 148 492 178 C550 206 606 232 654 236" />
            <path class="cad-accent" stroke-width="1.2" d="M24 188 L302 154 C364 146 426 158 488 188 C546 216 602 242 648 245" />
            <path class="cad-main" stroke-width="1.8" d="M402 74 C454 70 512 86 558 118 C586 138 600 162 592 178 C578 192 528 188 474 164 C426 142 392 106 392 86 C392 78 396 75 402 74 Z" />
            <path class="cad-fine" stroke-width="1.1" d="M412 83 C456 80 506 94 546 122 C568 138 580 156 574 168 C562 178 520 174 474 154 C434 136 406 106 406 91 Z" />
            <line class="cad-main" stroke-width="1.4" x1="518" y1="168" x2="546" y2="118" />
            <path class="cad-main" stroke-width="1.4" d="M524 236 C544 212 582 204 616 212 C644 218 656 234 650 250 C638 268 594 276 548 268 C526 264 514 250 524 236 Z" />
            <path class="cad-fine" stroke-width="1" d="M584 208 C592 228 594 252 586 271" />
            <path class="cad-main" stroke-width="1.6" d="M466 184 L506 196 L496 210 L458 196 Z" />
            <path class="cad-main" stroke-width="1.5" d="M614 186 L638 198 L630 208 L606 196 Z" />
            <path class="cad-main" stroke-width="1.5" d="M332 106 L378 96 L388 134 L340 142 Z" />
            <path class="cad-fine" stroke-width="1.2" d="M276 112 L316 104 L322 184 L282 188 Z" />
            <g class="cad-main" stroke-width="1.3">
              <polygon points="222,124 260,116 262,142 224,148" /><polygon points="178,134 210,127 212,150 180,155" />
              <polygon points="138,143 166,137 168,157 140,162" /><polygon points="102,151 126,146 128,164 104,168" />
              <polygon points="68,159 90,154 92,170 70,174" /><polygon points="38,166 56,162 58,176 40,179" />
            </g>
            <path class="cad-fine" stroke-width="1.2" d="M26 198 L490 268" />
            <ellipse class="cad-fine" stroke-width="1.2" cx="390" cy="252" rx="18" ry="8" />
            <ellipse class="cad-fine" stroke-width="1.2" cx="330" cy="243" rx="15" ry="7" />
            <ellipse class="cad-fine" stroke-width="1.1" cx="195" cy="222" rx="12" ry="5.5" />
            <path class="cad-fine" stroke-width="1.1" d="M188 94 L218 68 L194 46 M180 46 L210 46" />
            <line class="cad-fine" stroke-width="0.9" x1="80" y1="46" x2="460" y2="18" />
          </svg>
        </div>
        <div class="footer-bottom-bar">
          <div class="container footer-bottom">
            <div>© 1951–2026 中国铁道出版社有限公司 版权所有</div>
            <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
              <span>京ICP备16059432号-1（示意）</span>
              <span>京公网安备 1101020200XXXX号</span>
              <a href="#top" class="btn-back-top">返回顶部 ↑</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
};

window.tdLaunchAiChat = function(initialQuery) {
  function openNow() {
    if (window.tdOpenAiChat) window.tdOpenAiChat(initialQuery || "");
  }
  function loadScript(src, cb) {
    const s = document.createElement("script");
    s.src = src;
    s.onload = cb;
    document.body.appendChild(s);
  }
  if (window.tdOpenAiChat) {
    openNow();
    return;
  }
  const ensureAi = () => loadScript("assets/ai-chat.js", openNow);
  if (!window.TD_DIGITAL_PRODUCTS) {
    loadScript("assets/digital-data.js", ensureAi);
  } else {
    ensureAi();
  }
};

window.tdRenderBookCard = function(b) {
  return `
    <a class="book-card" href="book-detail.html?id=${b.id}" aria-label="${b.title}">
      <div class="book-cover-wrap">
        <div class="book-cover-art">
          <div class="book-cover-top">
            <div class="cover-cat">${b.cat} · ${b.binding}</div>
            <div class="cover-title">${b.title}</div>
          </div>
          <img src="${tdGetBookCoverImg(b)}" alt="" class="book-cover-photo" loading="lazy" />
          <div class="book-cover-foot">
            <span>中国铁道出版社</span>
            <img src="assets/logo-emblem.png" alt="" />
          </div>
        </div>
        <div class="book-badges">
          ${b.weight >= 500 ? `<span class="badge-pill badge-top">置顶</span>` : ""}
          ${b.featured ? `<span class="badge-pill badge-jp">精品</span>` : ""}
          ${b.isNew ? `<span class="badge-pill badge-new">新书</span>` : ""}
        </div>
      </div>
      <div class="book-info">
        <div class="book-name" title="${b.title}">${b.title}</div>
        <div class="book-meta">${b.author} · ${b.pubDate.slice(0, 7)}</div>
        <div class="book-bottom">
          <span class="book-price">¥${b.price.toFixed(2)}</span>
          <span class="book-isbn-mini">${b.ebook ? "含电子书" : b.cat}</span>
        </div>
      </div>
    </a>
  `;
};
