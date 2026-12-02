/**
 * 教培系统通用交互组件与导航框架 (Common UI & Layout Runner)
 * 依赖 store.js
 */

(function(global) {
  // 全局辅助查找
  function $(id) { return document.getElementById(id); }

  // 统一 1.7px 线性 SVG 图标字典（朱砂云境设计规范：零 Emoji）
  const SVG_ICO = (path, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24">${path}</svg>`;
  const NAV_SVG = {
    workbench: SVG_ICO('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    teach: SVG_ICO('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
    train: SVG_ICO('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>'),
    resource: SVG_ICO('<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>'),
    edu: SVG_ICO('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>'),
    teacher: SVG_ICO('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    student: SVG_ICO('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2.2"/><path d="M5.5 16.5c.8-1.8 2.2-2.5 3.5-2.5s2.7.7 3.5 2.5"/><path d="M14.5 9.5h4M14.5 13.5h4"/>'),
    room: SVG_ICO('<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/>'),
    approve: SVG_ICO('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'),
    org: SVG_ICO('<path d="M12 2L2 7h20L12 2z"/><path d="M4 10v8M9 10v8M15 10v8M20 10v8"/><path d="M2 21h20"/>'),
    finance: SVG_ICO('<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'),
    data: SVG_ICO('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>'),
    base: SVG_ICO('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    screen: SVG_ICO('<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>')
  };

  // 全局统一补全弹层（当遗留按钮触发“原型占位”时自动升级为朱砂云境规范交互弹窗）
  function openUnifiedActionModal(rawMsg) {
    const clean = String(rawMsg || '').replace(/（原型占位）|\(原型占位\)/g, '').trim();
    const title = clean.split(/[：:]/)[0].slice(0, 26) || '业务操作办理';
    const isExport = /导出|下载|打印/.test(clean);
    const isPreview = /预览|查看|明细/.test(clean);
    let mask = document.getElementById('zsyjAutoModal');
    if (!mask) {
      mask = document.createElement('div');
      mask.id = 'zsyjAutoModal';
      mask.className = 'mask';
      document.body.appendChild(mask);
    }
    const bodyHtml = isExport
      ? `<div class="alert" style="margin-bottom:12px"><span>将按照学院标准文档规范导出当前业务数据，导出行为同步记入系统审计日志。</span></div>
         <div class="f-row"><label>导出文件格式</label><select class="sel" id="zsyjExpFmt" style="width:100%"><option>Excel 标准台账 (.xlsx)</option><option>PDF 带水印存档版 (.pdf)</option><option>Word 红头汇报版 (.docx)</option></select></div>
         <div class="f-row"><label>导出范围与密级标注</label><input class="input" style="width:100%" value="当前筛选结果 · 内部资料（含操作人水印）"></div>`
      : isPreview
      ? `<div class="alert" style="margin-bottom:12px"><span>${clean}</span></div>
         <div style="background:#FAF8FB;border:1px solid #E7E2EA;border-radius:10px;padding:14px;font-size:12.5px;line-height:1.75;color:#574E48">
           <div><b>单据/档案编号：</b><span style="font-family:Consolas">REC-2026-${Math.floor(1000+Math.random()*9000)}</span></div>
           <div><b>核验状态：</b><span class="tag tag-green">SM3 完整性校验通过</span></div>
           <div><b>摘要说明：</b>系统已关联当前业务台账与审批留痕记录，支持打印归档或在线复核。</div>
         </div>`
      : `<div class="alert" style="margin-bottom:12px"><span>${clean}</span></div>
         <div class="f-row"><label>办理事项名称</label><input class="input" id="zsyjActName" style="width:100%" value="${title}"></div>
         <div class="f-row"><label>办理说明 / 备注（自动留痕）</label><textarea class="input" id="zsyjActNote" rows="3" style="width:100%;height:auto;padding:8px 10px" placeholder="请输入具体办理原因或补充信息…"></textarea></div>`;
    mask.innerHTML = `
      <div class="modal" style="width:520px">
        <div class="modal-head">
          <span>${title}</span>
          <span class="btn-text" onclick="document.getElementById('zsyjAutoModal').classList.add('hidden')">✕</span>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        <div class="modal-foot">
          <button class="btn btn-ghost" onclick="document.getElementById('zsyjAutoModal').classList.add('hidden')">取消</button>
          <button class="btn btn-primary" onclick="document.getElementById('zsyjAutoModal').classList.add('hidden');window._rawToast('已提交办理：${title}（操作已留痕）','success')">${isExport ? '立即导出' : (isPreview ? '确认归档' : '确认提交')}</button>
        </div>
      </div>`;
    mask.classList.remove('hidden');
  }

  // 统一消息提示
  function _rawToast(msg, type = 'info') {
    const prev = document.querySelector('.toast');
    if (prev) prev.remove();

    const t = document.createElement('div');
    t.className = 'toast';
    const dotColor = type === 'error' ? '#F87171' : (type === 'success' ? '#34D399' : (type === 'warning' ? '#FBBF24' : '#D9B675'));
    t.innerHTML = `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${dotColor};margin-right:8px;vertical-align:middle"></span><span>${msg}</span>`;
    document.body.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      setTimeout(() => t.remove(), 250);
    }, 2400);
  }
  global._rawToast = _rawToast;

  function toast(msg, type = 'info') {
    if (typeof msg === 'string' && /原型占位/.test(msg)) {
      openUnifiedActionModal(msg);
      return;
    }
    _rawToast(msg, type);
  }

  // PRD 2.4 完整标准系统导航地图 (13 大业务模块 · 统一线性 SVG 图标)
  const SYSTEM_NAVS = [
    { id: 'workbench', icon: NAV_SVG.workbench, name: '工作台', url: 'workbench.html', direct: true },
    {
      id: 'teach', icon: NAV_SVG.teach, name: '教学管理',
      children: [
        { id: 'teach-system', name: '课程体系', url: 'teaching.html?page=teach-system', pg: '4.2-P01' },
        { id: 'teach-course', name: '课程管理', url: 'teaching.html?page=teach-course', pg: '4.2-P02' }
      ]
    },
    {
      id: 'train', icon: NAV_SVG.train, name: '培训管理',
      children: [
        { id: 'train-class', name: '培训班管理', url: 'training.html', pg: '4.3-P01' },
        { id: 'base-category', name: '培训类别', url: 'teaching.html?page=base-category', pg: '4.2-P04' }
      ]
    },
    {
      id: 'resource', icon: NAV_SVG.resource, name: '资源管理',
      children: [
        { id: 'res-plan', name: '教案库', url: 'resource.html?page=res-plan', pg: '4.4-P01' },
        { id: 'res-book', name: '教材库', url: 'resource.html?page=res-book', pg: '4.4-P02' },
        { id: 'res-case', name: '案例库', url: 'resource.html?page=res-case', pg: '4.4-P03' },
        { id: 'res-self', name: '自他资源库', url: 'resource.html?page=res-self', pg: '4.4-P04' },
        { id: 'res-bank', name: '题库试卷库', url: 'resource.html?page=res-bank', pg: '4.4-P05' },
        { id: 'res-tag', name: '标签管理', url: 'resource.html?page=res-tag', pg: '4.4-P06' }
      ]
    },
    {
      id: 'edu', icon: NAV_SVG.edu, name: '教务组织',
      children: [
        { id: 'edu-plan', name: '教学计划管理', url: 'edu.html?page=edu-plan', pg: '4.5-P01' },
        { id: 'edu-data', name: '教务数据管理', url: 'edu.html?page=edu-data', pg: '4.5-P02' },
        { id: 'edu-report', name: '多维度报表', url: 'edu.html?page=edu-report', pg: '4.5-P03' },
        { id: 'edu-settle', name: '报告模板', url: 'edu.html?page=edu-settle', pg: '4.5-P05' },
        { id: 'room-point', name: '现场教学点', url: 'room.html?page=room-point', pg: '4.8-P01' },
        { id: 'room-room', name: '教室规格管理', url: 'room.html?page=room-room', pg: '4.8-P02' },
        { id: 'room-device', name: '人脸考勤设备', url: 'room.html?page=room-device', pg: '4.8-P03' }
      ]
    },
    {
      id: 'teacher', icon: NAV_SVG.teacher, name: '师资库',
      children: [
        { id: 'tea-list', name: '师资信息', url: 'teacher-lib.html?page=tea-list', pg: '4.6-P01' },
        { id: 'tea-tag', name: '分级分类', url: 'teacher-lib.html?page=tea-tag', pg: '4.6-P03' },
        { id: 'tea-portrait', name: '教师画像', url: 'teacher-lib.html?page=tea-portrait', pg: '4.6-P02' }
      ]
    },
    {
      id: 'student', icon: NAV_SVG.student, name: '学员库',
      children: [
        { id: 'stu-list', name: '学员信息', url: 'student-lib.html?page=stu-list', pg: '4.7-P01' },
        { id: 'stu-protocol', name: '礼宾顺序', url: 'student-lib.html?page=stu-protocol', pg: '4.7-P02' }
      ]
    },
    {
      id: 'approve', icon: NAV_SVG.approve, name: '审批管理',
      children: [
        { id: 'apv-my', name: '我的审批', url: 'approve.html?page=apv-my', pg: '4.9-P01' },
        { id: 'apv-record', name: '审批记录', url: 'approve.html?page=apv-record', pg: '4.9-P03' }
      ]
    },
    {
      id: 'finance', icon: NAV_SVG.finance, name: '财务管理',
      children: [
        { id: 'fin-budget', name: '培训预算', url: 'edu.html?page=fin-budget', pg: '4.5-F01' },
        { id: 'fin-settle', name: '培训结算', url: 'edu.html?page=fin-settle', pg: '4.5-F02' }
      ]
    },
    {
      id: 'data', icon: NAV_SVG.data, name: '数据管理',
      children: [
        { id: 'data-exchange', name: '数据交互', url: 'edu.html?page=edu-export', pg: '4.5-P04' },
        { id: 'data-archive', name: '数据归档', url: 'archive.html', pg: '4.13-P01' }
      ]
    },
    {
      id: 'base', icon: NAV_SVG.base, name: '系统设置',
      children: [
        { id: 'org-structure', name: '组织架构', url: 'org.html?page=org-structure', pg: '4.10-P01' },
        { id: 'org-account', name: '账户管理', url: 'org.html?page=org-account', pg: '4.10-P02' },
        { id: 'org-user', name: '角色管理', url: 'org.html?page=org-user', pg: '4.10-P03' },
        { id: 'org-data', name: '数据权限', url: 'org.html?page=org-data', pg: '4.10-P04' },
        { id: 'org-three', name: '三员分立', url: 'org.html?page=org-three', pg: '4.10-P05' },
        { id: 'base-log', name: '操作日志', url: 'base.html?page=base-log', pg: '4.11-P03' },
        { id: 'base-rule', name: '经费规则', url: 'base.html?page=base-rule', pg: '4.11-P04' },
        { id: 'base-security', name: '安全策略', url: 'base.html?page=base-security', pg: '4.11-P05' }
      ]
    },
    {
      id: 'screen', icon: NAV_SVG.screen, name: '可视大屏',
      children: [
        { id: 'scr-overview', name: '总览大屏', url: 'screen.html?scr=overview', pg: '4.12', target: '_blank' },
        { id: 'scr-study', name: '学情大屏', url: 'screen.html?scr=study', pg: '4.12', target: '_blank' },
        { id: 'scr-resource', name: '资源大屏', url: 'screen.html?scr=resource', pg: '4.12', target: '_blank' }
      ]
    }
  ];


  // 全局侧边栏展开/收起切换与持久化
  function setNavCollapsed(isCollapsed) {
    document.body.classList.toggle('nav-collapsed', isCollapsed);
    localStorage.setItem('sidenav_collapsed', isCollapsed ? '1' : '0');
    updateCollapseUI(isCollapsed);
    hideNavFlyout(0);
  }

  function toggleNavCollapsed() {
    setNavCollapsed(!document.body.classList.contains('nav-collapsed'));
  }

  function updateCollapseUI(isCollapsed) {
    const collapseBtn = $('navCollapse');
    if (collapseBtn) {
      const icon = collapseBtn.querySelector('.collapse-icon');
      const text = collapseBtn.querySelector('.collapse-text');
      if (icon) icon.textContent = isCollapsed ? '⇥' : '⇤';
      if (text) text.textContent = isCollapsed ? '展开' : '收起导航';
      collapseBtn.setAttribute('title', isCollapsed ? '点击展开侧边栏' : '点击收起侧边栏');
    }
    const edgeBtn = $('sidenavEdgeToggle');
    if (edgeBtn) {
      edgeBtn.textContent = isCollapsed ? '›' : '‹';
      edgeBtn.setAttribute('title', isCollapsed ? '展开导航' : '收起导航');
    }
    const tbToggle = $('tbNavToggle');
    if (tbToggle) {
      tbToggle.setAttribute('title', isCollapsed ? '展开侧边栏导航' : '收起侧边栏导航');
    }
  }

  let flyoutTimer = null;
  function getNavFlyout() {
    let flyout = $('globalNavFlyout');
    if (!flyout) {
      flyout = document.createElement('div');
      flyout.id = 'globalNavFlyout';
      flyout.className = 'nav-flyout hidden';
      document.body.appendChild(flyout);

      flyout.addEventListener('mouseenter', () => clearTimeout(flyoutTimer));
      flyout.addEventListener('mouseleave', () => hideNavFlyout(120));
      flyout.addEventListener('click', (e) => {
        const item = e.target.closest('.flyout-item') || e.target.closest('.flyout-direct');
        if (item) {
          const url = item.dataset.url;
          const target = item.dataset.target;
          const childId = item.dataset.id;
          hideNavFlyout(0);

          if (childId && typeof window.showView === 'function' && window.VIEW_NAME && window.VIEW_NAME[childId]) {
            window.showView(childId);
            document.querySelectorAll('.nav-child').forEach(n => n.classList.remove('active'));
            const sideChild = document.querySelector(`.nav-child[data-id="${childId}"]`);
            if (sideChild) sideChild.classList.add('active');
            try {
              const u = new URL(location);
              u.searchParams.set('page', childId);
              window.history.replaceState({}, '', u);
            } catch(e) {}
            return;
          }

          if (childId && typeof window.showLib === 'function' && window.LIB_NAME && window.LIB_NAME[childId]) {
            window.showLib(childId);
            document.querySelectorAll('.nav-child').forEach(n => n.classList.remove('active'));
            const sideChild = document.querySelector(`.nav-child[data-id="${childId}"]`);
            if (sideChild) sideChild.classList.add('active');
            try {
              const u = new URL(location);
              u.searchParams.set('page', childId);
              window.history.replaceState({}, '', u);
            } catch(e) {}
            return;
          }

          if (target === '_blank' || (url && url.includes('screen.html'))) {
            window.open(url, '_blank');
            return;
          }

          if (url) {
            sessionStorage.setItem('sidenav_last_id', childId || '');
            location.href = url;
          }
        }
      });
    }
    return flyout;
  }

  function showNavFlyout(groupEl) {
    if (!document.body.classList.contains('nav-collapsed')) return;
    clearTimeout(flyoutTimer);
    const groupId = groupEl.dataset.group;
    const g = SYSTEM_NAVS.find(item => item.id === groupId);
    if (!g) return;

    const flyout = getNavFlyout();
    const rect = groupEl.getBoundingClientRect();
    const top = Math.max(56, Math.min(rect.top, window.innerHeight - 280));

    if (g.direct) {
      flyout.innerHTML = `
        <div class="flyout-header flyout-direct" data-url="${g.url}">${g.icon} ${g.name}</div>
      `;
    } else {
      const activeChild = groupEl.querySelector('.nav-child.active');
      const activeId = activeChild ? activeChild.dataset.id : '';
      flyout.innerHTML = `
        <div class="flyout-header">${g.icon} ${g.name}</div>
        <div class="flyout-body">
          ${(g.children || []).map(c => {
            const fCnt = (c.id === 'apv-my') ? getApprovalPendingCount() : 0;
            const fBadge = (c.id === 'apv-my' && fCnt > 0) ? `<span class="nav-badge" data-cnt="${fCnt}">${fCnt > 99 ? '99+' : fCnt}</span>` : '';
            return `
              <div class="flyout-item ${c.id === activeId ? 'active' : ''}" data-id="${c.id}" data-url="${c.url}" data-target="${c.target || ''}" style="display:flex;align-items:center;justify-content:space-between">
                <span>${c.name}</span>
                ${fBadge}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    flyout.style.top = top + 'px';
    flyout.style.left = '54px';
    flyout.classList.remove('hidden');
  }

  function hideNavFlyout(delay = 120) {
    clearTimeout(flyoutTimer);
    const flyout = $('globalNavFlyout');
    if (!flyout) return;
    if (delay === 0) {
      flyout.classList.add('hidden');
    } else {
      flyoutTimer = setTimeout(() => flyout.classList.add('hidden'), delay);
    }
  }

  // 渲染顶部栏
  function renderTopbar() {
    let topbar = document.querySelector('header.topbar');
    if (!topbar) {
      topbar = document.createElement('header');
      topbar.className = 'topbar';
      document.body.prepend(topbar);
    }

    const curUser = (global.TREA_STORE && global.TREA_STORE.data && global.TREA_STORE.data.currentUser) || {
      id: 'U101',
      name: '张三',
      dept: '教务管理办',
      role: '三级管理员',
      avatar: '张'
    };

    function getPendingNoticeCount() {
      try {
        const stored = localStorage.getItem('TREA_NOTICES_V1');
        if (stored) {
          const list = JSON.parse(stored);
          return list.filter(n => !n.read).length;
        }
      } catch(e) {}
      return 6;
    }
    const pendingCount = getPendingNoticeCount();

    topbar.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <button class="tb-collapse-btn" id="tbNavToggle" title="折叠/展开左侧导航">${SVG_ICO('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>')}</button>
        <div class="tb-logo" onclick="location.href='workbench.html'">
          <div class="mark">院</div>
          <div class="title-box">
            <span class="name">**学院教培管理系统</span>
            <span class="sub">涉外干部教育培训 · 纯内网专版</span>
          </div>
        </div>
      </div>
      <div class="tb-search">
        <span class="icon">${SVG_ICO('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', 'ico ico-sm')}</span>
        <input class="input" id="globalSearchInput" placeholder="全局精准检索：班次 / 课程 / 师资 / 学员 / 申请单…">
      </div>
      <div class="tb-right">
        <span class="tb-tag-sec">${SVG_ICO('<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z"/><path d="m9 12 2 2 4-4"/>', 'ico ico-sm')} 等保二级内网运行中</span>
        <div class="tb-icon" onclick="location.href='notice.html'" title="全局消息通知与待办中心">
          ${SVG_ICO('<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>')}
          <span class="tb-badge" id="topbarPendingBadge">${pendingCount}</span>
        </div>
        <div class="tb-icon" onclick="window.open('screen.html?scr=overview', '_blank')" title="大屏展示 (新窗口打开)">${SVG_ICO('<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>')}</div>
        <div class="tb-user" id="topbarUserBtn">
          <div class="tb-avatar">${curUser.avatar || curUser.name[0]}</div>
          <div style="display:flex;flex-direction:column;line-height:1.2">
            <span style="font-size:12.5px;font-weight:700">${curUser.name}</span>
            <span style="font-size:10.5px;color:#8C827A">${curUser.role}</span>
          </div>
          <span style="font-size:10px;margin-left:2px;color:#8C827A">▾</span>
        </div>

        <!-- 用户下拉菜单 (支持快速切换身份体验) -->
        <div class="dropdown-menu hidden" id="topbarUserMenu">
          <div class="dd-header">
            <div class="dd-name">${curUser.name} · ${curUser.dept}</div>
            <div class="dd-role">当前角色：<b>${curUser.role}</b></div>
          </div>
          <div class="dd-item" onclick="location.href='notice.html'">我的通知与待办</div>
          <div class="dd-item" onclick="location.href='account-security.html'">个人账户安全设置（OTP令牌）</div>
          <div class="dd-item" onclick="window.open('../phone/otp-token.html', '_blank')">手机离线动态令牌 APP</div>
          <div class="dd-divider"></div>
          <div style="padding:6px 14px 2px;font-size:11px;color:var(--text-3)">快速切换角色演示：</div>
          <div class="dd-item" onclick="switchRole('办训人员')">办训人员 (三级管理员 · 张三)</div>
          <div class="dd-item" onclick="switchRole('处领导')">处领导 (二级管理员 · 李处长)</div>
          <div class="dd-item" onclick="switchRole('院领导')">院领导 (一级特批 · 李院长)</div>
          <div class="dd-item" onclick="switchRole('教研教师')">教研教师 (特聘教授 · 欧阳文华)</div>
          <div class="dd-divider"></div>
          <div style="padding:2px 14px 2px;font-size:11px;color:var(--text-3)">三员分立角色切换：</div>
          <div class="dd-item" onclick="switchRole('系统管理员')">系统管理员 (刘系统)</div>
          <div class="dd-item" onclick="switchRole('安全保密管理员')">安全保密管理员 (陈保密)</div>
          <div class="dd-item" onclick="switchRole('安全审计员')">安全审计员 (张审计)</div>
          <div class="dd-divider"></div>
          <div class="dd-item" onclick="resetStoreData()" style="color:var(--warning)">重置演示种子数据</div>
          <div class="dd-item" onclick="location.href='login.html'" style="color:var(--danger)">退出返回登录页</div>
        </div>
      </div>
    `;

    // 交互绑定：侧边栏折叠切换
    const navToggle = $('tbNavToggle');
    if (navToggle) {
      navToggle.onclick = () => {
        toggleNavCollapsed();
      };
    }

    const userBtn = $('topbarUserBtn');
    const userMenu = $('topbarUserMenu');
    if (userBtn && userMenu) {
      userBtn.onclick = (e) => {
        e.stopPropagation();
        userMenu.classList.toggle('hidden');
      };
      document.addEventListener('click', () => userMenu.classList.add('hidden'));
    }

    const searchInput = $('globalSearchInput');
    const searchWrap = searchInput ? searchInput.closest('.tb-search') : null;
    if (searchInput) {
      // 若当前在 search.html，自动同步 URL 关键词到顶部搜索框
      const curFile = location.pathname.split('/').pop() || '';
      if (curFile.includes('search.html')) {
        const urlParams = new URLSearchParams(location.search);
        const kw = urlParams.get('keyword') || urlParams.get('q') || '';
        if (kw) searchInput.value = kw;
      }

      const triggerSearch = () => {
        const val = searchInput.value.trim();
        if (!val) {
          if (curFile.includes('search.html') && typeof window.doSearch === 'function') {
            window.doSearch('');
          }
          return;
        }
        if (curFile.includes('search.html') && typeof window.doSearch === 'function') {
          window.doSearch(val);
        } else {
          location.href = `search.html?keyword=${encodeURIComponent(val)}`;
        }
      };

      searchInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          triggerSearch();
        }
      };

      if (searchWrap) {
        const searchIcon = searchWrap.querySelector('.icon');
        if (searchIcon) {
          searchIcon.style.cursor = 'pointer';
          searchIcon.title = '点击立即进行全局搜索';
          searchIcon.onclick = triggerSearch;
        }
      }
    }
  }

  // 渲染侧边栏
  
  // 获取当前系统待审批数量
  function getApprovalPendingCount() {
    try {
      if (typeof window.getApprovalPendingCount === 'function' && window.getApprovalPendingCount !== getApprovalPendingCount) {
        return window.getApprovalPendingCount();
      }
      if (Array.isArray(window.BILLS) && typeof window.todoOf === 'function') {
        const c = window.BILLS.filter(window.todoOf).length;
        localStorage.setItem('TREA_APPROVAL_PENDING_COUNT', String(c));
        return c;
      }
      const cached = localStorage.getItem('TREA_APPROVAL_PENDING_COUNT');
      if (cached !== null && cached !== undefined) {
        const n = parseInt(cached, 10);
        if (!isNaN(n)) return n;
      }
      if (window.TREA_STORE && window.TREA_STORE.data && Array.isArray(window.TREA_STORE.data.approvals)) {
        const c = window.TREA_STORE.data.approvals.filter(a => a.status === '待审批' || a.status === '审核中').length;
        if (c > 0) return c;
      }
    } catch(e) {}
    return 10;
  }

  // 动态更新左侧导航栏待审批角标
  function updateNavApprovalBadge(count) {
    if (count === undefined || count === null) {
      count = getApprovalPendingCount();
    }
    try {
      localStorage.setItem('TREA_APPROVAL_PENDING_COUNT', String(count));
    } catch(e) {}

    const badgeStr = count > 0 ? (count > 99 ? '99+' : String(count)) : '';

    // 更新「我的审批」子菜单角标
    document.querySelectorAll('.nav-child[data-id="apv-my"]').forEach(el => {
      let b = el.querySelector('.nav-badge');
      if (!b) {
        b = document.createElement('span');
        b.className = 'nav-badge';
        el.appendChild(b);
      }
      b.textContent = badgeStr;
      b.dataset.cnt = count;
      b.style.display = count > 0 ? 'inline-flex' : 'none';
    });

    // 更新「审批管理」父级组角标与折叠红点
    document.querySelectorAll('.nav-group[data-group="approve"]').forEach(grp => {
      const p = grp.querySelector('.nav-parent');
      if (p) {
        let dot = p.querySelector('.nav-group-dot');
        if (!dot) {
          dot = document.createElement('span');
          dot.className = 'nav-group-dot';
          p.appendChild(dot);
        }
        dot.textContent = badgeStr;
        dot.dataset.cnt = count;
        dot.style.display = count > 0 ? '' : 'none';

        let pb = p.querySelector('.nav-badge-parent');
        if (!pb) {
          pb = document.createElement('span');
          pb.className = 'nav-badge-parent';
          const caret = p.querySelector('.nav-caret');
          if (caret) p.insertBefore(pb, caret);
          else p.appendChild(pb);
        }
        pb.textContent = badgeStr;
        pb.dataset.cnt = count;
        pb.style.display = count > 0 ? 'inline-flex' : 'none';
      }
    });

    // 更新悬浮二级菜单中的角标
    const flyoutItem = document.querySelector('.flyout-item[data-id="apv-my"]');
    if (flyoutItem) {
      let b = flyoutItem.querySelector('.nav-badge');
      if (!b) {
        b = document.createElement('span');
        b.className = 'nav-badge';
        flyoutItem.appendChild(b);
      }
      b.textContent = badgeStr;
      b.dataset.cnt = count;
      b.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  global.getApprovalPendingCount = getApprovalPendingCount;
  global.updateNavApprovalBadge = updateNavApprovalBadge;

  function renderSidenav() {
    let sidenav = document.querySelector('aside.sidenav');
    if (!sidenav) {
      sidenav = document.createElement('aside');
      sidenav.className = 'sidenav';
      document.body.appendChild(sidenav);
    }

    const currentPath = location.pathname.split('/').pop() || 'workbench.html';
    const searchParams = new URLSearchParams(location.search);
    const curPageParam = searchParams.get('page') || searchParams.get('tab') || searchParams.get('scr');
    const lastNavId = sessionStorage.getItem('sidenav_last_id') || '';

    // 预检：如果带了 page/tab/scr 参数，且在某个菜单组中已精确命中子项，则其他同文件名的菜单组不得再按文件名兜底误高亮
    const hasExactParamMatch = !!(curPageParam && SYSTEM_NAVS.some(g => (g.children || []).some(c => {
      const file = c.url.split('?')[0];
      return (file === currentPath) && (c.id === curPageParam || c.url.includes(curPageParam));
    })));

    const navItemsHtml = SYSTEM_NAVS.map(g => {
      let isGroupActive = false;
      let isGroupOpen = false;
      let matchedChildIndex = -1;

      if (g.direct) {
        isGroupActive = currentPath === g.url;
      } else if (g.children) {
        const isMatchedFile = g.children.some(c => c.url.split('?')[0] === currentPath);
        // 1. 优先根据页面参数匹配属于当前页面的子项
        if (curPageParam) {
          matchedChildIndex = g.children.findIndex(c => {
            const file = c.url.split('?')[0];
            return (file === currentPath) && (c.id === curPageParam || c.url.includes(curPageParam));
          });
        }
        // 2. 若页面无参数但有最后点击的导航项ID且属于该页面
        if (matchedChildIndex === -1 && !hasExactParamMatch && lastNavId) {
          matchedChildIndex = g.children.findIndex(c => c.id === lastNavId && c.url.split('?')[0] === currentPath);
        }
        // 3. 兜底按当前文件名匹配当前组的第一个子项（仅在无精确参数命中时生效）
        if (matchedChildIndex === -1 && !hasExactParamMatch && isMatchedFile) {
          matchedChildIndex = g.children.findIndex(c => {
            const parts = c.url.split('?');
            const file = parts[0];
            const hasParam = !!parts[1];
            if (file !== currentPath) return false;
            if (!curPageParam && hasParam) return false;
            return true;
          });
        }
        if (matchedChildIndex === -1 && g.id === 'train' && currentPath === 'training-schedule.html') {
          matchedChildIndex = g.children.findIndex(c => c.id === 'train-class');
        }

        const savedGroupOpen = sessionStorage.getItem('nav_open_' + g.id);
        isGroupOpen = (matchedChildIndex !== -1) || (savedGroupOpen === '1');
      }

const groupApvCnt = (g.id === 'approve') ? getApprovalPendingCount() : 0;
      const groupBadgeHtml = (g.id === 'approve' && groupApvCnt > 0)
        ? `<span class="nav-badge-parent" data-cnt="${groupApvCnt}">${groupApvCnt > 99 ? '99+' : groupApvCnt}</span><span class="nav-group-dot" data-cnt="${groupApvCnt}">${groupApvCnt > 99 ? '99+' : groupApvCnt}</span>`
        : '';

      return `
        <div class="nav-group ${isGroupOpen ? 'open' : ''}" data-group="${g.id}">
          <div class="nav-parent ${isGroupActive ? 'active-direct' : ''}" data-id="${g.id}" data-direct="${g.direct ? 'true' : 'false'}" data-url="${g.url || ''}" title="${g.name}">
            <span class="nav-icon">${g.icon}</span>
            <span class="nav-label">${g.name}</span>
            ${groupBadgeHtml}
            ${g.children ? '<span class="nav-caret">▸</span>' : ''}
          </div>
          ${g.children ? `
            <div class="nav-children">
              ${g.children.map((c, idx) => {
                const isChildActive = (idx === matchedChildIndex);
                const isBlank = c.target === '_blank' || (c.url && c.url.includes('screen.html'));
                const apvCnt = (c.id === 'apv-my') ? getApprovalPendingCount() : 0;
                const apvBadgeHtml = (c.id === 'apv-my' && apvCnt > 0) ? `<span class="nav-badge" data-cnt="${apvCnt}">${apvCnt > 99 ? '99+' : apvCnt}</span>` : '';
                return `
                  <div class="nav-child ${isChildActive ? 'active' : ''}" data-id="${c.id}" data-url="${c.url}" data-name="${c.name}" data-pg="${c.pg || ''}" ${isBlank ? 'data-target="_blank"' : ''} title="${c.name} (${c.pg || ''})${isBlank ? ' [新窗口打开]' : ''}">
                    <span class="nav-label">${c.name}${isBlank ? ' <span style="font-size:11px;opacity:0.75;margin-left:2px">↗</span>' : ''}</span>
                    ${apvBadgeHtml}
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    sidenav.innerHTML = `
      <div class="sidenav-edge-toggle" id="sidenavEdgeToggle" title="展开/收起导航">‹</div>
      <div class="sidenav-scroll">
        ${navItemsHtml}
      </div>
      <div class="nav-collapse" id="navCollapse" title="收起/展开导航">
        <span class="collapse-icon">⇤</span><span class="collapse-text">收起导航</span>
      </div>
    `;

    // 绑定悬浮二级浮层菜单 (仅在折叠态下生效)
    sidenav.querySelectorAll('.nav-group').forEach(group => {
      group.addEventListener('mouseenter', () => showNavFlyout(group));
      group.addEventListener('mouseleave', () => hideNavFlyout(120));
    });

    // 侧边栏专用内部滚动对齐函数，只调整 .sidenav-scroll 容器，绝不影响主页面 window 的视口滚动
    function scrollNavElementIntoView(el, behavior = 'auto') {
      if (!el) return;
      const sc = sidenav.querySelector('.sidenav-scroll') || sidenav;
      if (!sc) return;

      const scRect = sc.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();

      // 如果目标在侧边栏可见区域上方，向下调整视口，预留 14px 边距
      if (elRect.top < scRect.top) {
        const diff = scRect.top - elRect.top + 14;
        sc.scrollTo({ top: Math.max(0, sc.scrollTop - diff), behavior: behavior });
      }
      // 如果目标在侧边栏可见区域下方，向上调整视口，预留 14px 边距
      else if (elRect.bottom > scRect.bottom) {
        const diff = elRect.bottom - scRect.bottom + 14;
        sc.scrollTo({ top: sc.scrollTop + diff, behavior: behavior });
      }

      // 保存真实的滚动位置
      sessionStorage.setItem('sidenav_scroll_top', sc.scrollTop);
    }
    global.scrollNavElementIntoView = scrollNavElementIntoView;

    // 监听侧边栏滚动，实时持久化滚动位置，防止页面刷新或跳转后丢失视口位置
    const scrollContainer = sidenav.querySelector('.sidenav-scroll') || sidenav;
    if (!scrollContainer.__boundScrollEvent) {
      scrollContainer.__boundScrollEvent = true;
      scrollContainer.addEventListener('scroll', function() {
        sessionStorage.setItem('sidenav_scroll_top', scrollContainer.scrollTop);
      }, { passive: true });
    }

    // 恢复侧边栏滚动高度，并将激活的导航项平滑保持在当前视野可见区域
    function keepActiveNavInView() {
      const sc = sidenav.querySelector('.sidenav-scroll') || sidenav;
      const savedScroll = sessionStorage.getItem('sidenav_scroll_top');
      if (savedScroll !== null && !isNaN(parseInt(savedScroll, 10))) {
        sc.scrollTop = parseInt(savedScroll, 10);
      }
      const activeEl = sidenav.querySelector('.nav-child.active') || sidenav.querySelector('.nav-parent.active-direct');
      if (activeEl) {
        const parentGroup = activeEl.closest('.nav-group');
        if (parentGroup && !parentGroup.classList.contains('open')) {
          parentGroup.classList.add('open');
        }
        scrollNavElementIntoView(activeEl, 'auto');
      }
    }

    keepActiveNavInView();
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(keepActiveNavInView);
    }
    setTimeout(keepActiveNavInView, 60);
    setTimeout(keepActiveNavInView, 220);

    // 同步展开/折叠按钮文字与状态
    updateCollapseUI(document.body.classList.contains('nav-collapsed'));

    // 绑定侧边栏专属捕获级事件处理（优先拦截并阻断冒泡，杜绝旧页面内联脚本重复 toggle）
    if (!sidenav.__boundNavEvents) {
      sidenav.__boundNavEvents = true;
      sidenav.addEventListener('click', function(e) {
        const sc = sidenav.querySelector('.sidenav-scroll') || sidenav;

        // 1. 折叠侧边栏
        const collapseBtn = e.target.closest('#navCollapse') || e.target.closest('.nav-collapse') || e.target.closest('#sidenavEdgeToggle');
        if (collapseBtn) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          toggleNavCollapsed();
          return;
        }

        // 2. 一级菜单
        const parent = e.target.closest('.nav-parent');
        if (parent) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          const isDirect = parent.dataset.direct === 'true';
          if (isDirect) {
            const url = parent.dataset.url || 'workbench.html';
            sessionStorage.setItem('sidenav_scroll_top', sc.scrollTop);
            sessionStorage.setItem('sidenav_last_id', parent.dataset.id || '');
            location.href = url;
            return;
          }
          const group = parent.closest('.nav-group');
          if (group) {
            const willOpen = !group.classList.contains('open');
            group.classList.toggle('open', willOpen);
            sessionStorage.setItem('nav_open_' + group.dataset.group, willOpen ? '1' : '0');
            sessionStorage.setItem('sidenav_scroll_top', sc.scrollTop);

            if (willOpen) {
              setTimeout(() => {
                scrollNavElementIntoView(parent, 'auto');
              }, 40);
            }
          }
          return;
        }

        // 3. 二级子菜单
        const child = e.target.closest('.nav-child');
        if (child) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();

          const childId = child.dataset.id;
          const url = child.dataset.url;

          // 记录当前滚动高度和点击的项，防止页面跳转后重置导致用户找不到上下文
          sessionStorage.setItem('sidenav_scroll_top', sc.scrollTop);
          sessionStorage.setItem('sidenav_last_id', childId || '');

          // 兼容同页面内的局部视图切换 (如 base.html, room.html, org.html 等)
          if (typeof window.showView === 'function' && childId && window.VIEW_NAME && window.VIEW_NAME[childId]) {
            window.showView(childId);
            sidenav.querySelectorAll('.nav-child').forEach(n => n.classList.remove('active'));
            child.classList.add('active');
            scrollNavElementIntoView(child, 'smooth');
            try {
              const u = new URL(location);
              u.searchParams.set('page', childId);
              window.history.replaceState({}, '', u);
            } catch(e) {}
            return;
          }

          // 兼容 resource.html 内部切换 (如 showLib)
          if (typeof window.showLib === 'function' && childId && window.LIB_NAME && window.LIB_NAME[childId]) {
            window.showLib(childId);
            sidenav.querySelectorAll('.nav-child').forEach(n => n.classList.remove('active'));
            child.classList.add('active');
            scrollNavElementIntoView(child, 'smooth');
            try {
              const u = new URL(location);
              u.searchParams.set('page', childId);
              window.history.replaceState({}, '', u);
            } catch(e) {}
            return;
          }

          if (child.dataset.target === '_blank' || (url && url.includes('screen.html'))) {
            window.open(url, '_blank');
            return;
          }

          if (url) {
            location.href = url;
          }
        }
      }, true); // capture = true
    }
  }

  global.toggleNavGroup = function(groupId) {
    const el = document.querySelector(`.nav-group[data-group="${groupId}"]`);
    if (el) {
      el.classList.toggle('open');
      sessionStorage.setItem('nav_open_' + groupId, el.classList.contains('open') ? '1' : '0');
    }
  };

  global.setNavActive = function(elOrId) {
    const sidenav = document.querySelector('aside.sidenav');
    const sc = sidenav ? (sidenav.querySelector('.sidenav-scroll') || sidenav) : null;
    document.querySelectorAll('.nav-child').forEach(n => n.classList.remove('active'));
    if (!elOrId) return;
    let target = null;
    if (typeof elOrId === 'string') {
      target = document.querySelector(`.nav-child[data-id="${elOrId}"]`);
    } else if (elOrId && elOrId.classList) {
      target = elOrId;
    }
    if (target) {
      target.classList.add('active');
      const group = target.closest('.nav-group');
      if (group && !group.classList.contains('open')) {
        group.classList.add('open');
      }
      if (sc) {
        sessionStorage.setItem('sidenav_last_id', target.dataset.id || '');
        sessionStorage.setItem('sidenav_scroll_top', sc.scrollTop);
        if (typeof global.scrollNavElementIntoView === 'function') {
          global.scrollNavElementIntoView(target, 'auto');
        }
      }
    }
  };

  global.switchRole = function(role) {
    if (global.TREA_STORE) {
      global.TREA_STORE.switchUser(role);
      toast(`已成功切换为「${role}」视角，正在刷新系统权限与数据...`, 'success');
      setTimeout(() => location.reload(), 500);
    }
  };

  global.resetStoreData = async function() {
    if (await zhConfirm('确认重置演示种子数据为初始状态？', { title: '重置演示数据', okText: '确认重置', danger: true })) {
      if (global.TREA_STORE) global.TREA_STORE.reset();
      toast('演示数据已重置为初始状态！', 'success');
      setTimeout(() => location.reload(), 400);
    }
  };

  // 页面加载自动初始化框架
  
  // 全局即时悬浮气泡框（针对 .cell-ellipsis 与截断文本，鼠标移入即时显示完整文字）
  function initGlobalTooltip() {
    let tipEl = document.getElementById('globalFloatingTooltip');
    if (!tipEl) {
      tipEl = document.createElement('div');
      tipEl.id = 'globalFloatingTooltip';
      tipEl.className = 'floating-tooltip';
      document.body.appendChild(tipEl);
    }

    document.addEventListener('mouseover', function(e) {
      const target = e.target.closest('.cell-ellipsis, [data-tooltip]');
      if (!target) return;
      const text = target.getAttribute('data-tooltip') || target.getAttribute('title') || target.dataset.fullTitle || target.textContent.trim();
      if (!text) return;

      if (target.hasAttribute('title')) {
        target.dataset.originalTitle = target.getAttribute('title');
        target.removeAttribute('title');
      }

      tipEl.textContent = text;
      tipEl.style.display = 'block';
      tipEl.classList.add('show');

      const rect = target.getBoundingClientRect();
      const tipRect = tipEl.getBoundingClientRect();
      let top = rect.top - tipRect.height - 8;
      let left = rect.left;

      if (top < 10) top = rect.bottom + 8;
      if (left < 10) left = 10;
      if (left + tipRect.width > window.innerWidth - 10) {
        left = window.innerWidth - tipRect.width - 10;
      }

      tipEl.style.top = top + 'px';
      tipEl.style.left = left + 'px';
    });

    document.addEventListener('mouseout', function(e) {
      const target = e.target.closest('.cell-ellipsis, [data-tooltip]');
      if (!target) return;
      if (target.dataset.originalTitle) {
        target.setAttribute('title', target.dataset.originalTitle);
      }
      tipEl.classList.remove('show');
      tipEl.style.display = 'none';
    });
  }

  // 全局表格自适应与横向滚动保护 (确保列数多时不会溢出卡片或被视口截断)
  function ensureTableResponsive(rootNode) {
    try {
      const scope = rootNode || document;
      const tables = scope.querySelectorAll('table.data-table, table.report-table, table.perm-matrix-table, table.matrix-table, table.doc-table, table.sched-month-table, table.dim-table');
      tables.forEach(table => {
        const parent = table.parentElement;
        if (!parent) return;

        const firstRowCells = table.querySelectorAll('tr:first-child > th, tr:first-child > td');
        const colCount = firstRowCells.length;

        const isWrapped = parent.classList.contains('table-wrap') || 
                          parent.classList.contains('table-responsive') || 
                          parent.classList.contains('table-scroll');

        if (!isWrapped) {
          const parentStyle = window.getComputedStyle ? window.getComputedStyle(parent) : null;
          const parentHasScroll = parentStyle && (parentStyle.overflowX === 'auto' || parentStyle.overflowX === 'scroll');

          if (!parentHasScroll) {
            const wrap = document.createElement('div');
            wrap.className = 'table-wrap';
            parent.insertBefore(wrap, table);
            wrap.appendChild(table);
          }
        }

        // 根据列数设置合理的最小宽度保障，确保多列或多操作按钮不挤压换行，平滑触发横向滚动
        if (!table.style.minWidth) {
          if (colCount >= 10) {
            table.style.minWidth = '1180px';
          } else if (colCount >= 8) {
            table.style.minWidth = '1050px';
          } else if (colCount >= 6) {
            table.style.minWidth = '880px';
          }
        }
      });
    } catch(err) {
      console.warn('ensureTableResponsive error:', err);
    }
  }

  // 监听动态插入的内容（如异步切换 tab、动态筛选刷新）
  function setupResponsiveTableObserver() {
    ensureTableResponsive();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      let timer = null;
      const observer = new MutationObserver((mutations) => {
        let hasTableChange = false;
        for (let i = 0; i < mutations.length; i++) {
          const m = mutations[i];
          if (m.addedNodes && m.addedNodes.length > 0) {
            for (let j = 0; j < m.addedNodes.length; j++) {
              const node = m.addedNodes[j];
              if (node.nodeType === 1) {
                if (node.tagName === 'TABLE' || (node.querySelector && node.querySelector('table'))) {
                  hasTableChange = true;
                  break;
                }
              }
            }
          }
          if (hasTableChange) break;
        }
        if (hasTableChange) {
          clearTimeout(timer);
          timer = setTimeout(() => {
            ensureTableResponsive();
          }, 30);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  function initFrame() {
    // 登录页与大屏可视化页面不渲染管理后台的全局顶部和侧边栏
    const isLogin = location.pathname.endsWith('login.html');
    const isScreen = location.pathname.endsWith('screen.html') || location.href.includes('screen.html');
    const isSchedule = location.pathname.endsWith('training-schedule.html') || location.href.includes('training-schedule.html');
    if (!isLogin && !isScreen) {
      if (isSchedule || localStorage.getItem('sidenav_collapsed') === '1') {
        document.body.classList.add('nav-collapsed');
      }
      try {
        renderTopbar();
      } catch(e) {
        console.error('renderTopbar failed:', e);
      }
      try {
        renderSidenav();
      } catch(e) {
        console.error('renderSidenav failed:', e);
      }
      try {
        initGlobalTooltip();
      } catch(e) {}
      try {
        setupResponsiveTableObserver();
      } catch(e) {}
    } else {
      try {
        setupResponsiveTableObserver();
      } catch(e) {}
    }
    try {
      initUnifiedSvgIcons();
    } catch(e) {}
    try {
      initUnifiedZhSelects();
    } catch(e) {}
  }

  // 全站 Emoji → 朱砂云境 1.7px 统一线性 SVG 图标自动转换引擎
  function initUnifiedSvgIcons() {
    const P = {
      doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
      edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
      clip: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
      lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      unlock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
      key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
      shield: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z"/><path d="m9 12 2 2 4-4"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M2.5 12h19"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
      users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      check: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
      warn: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
      ban: '<circle cx="12" cy="12" r="9"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',
      err: '<circle cx="12" cy="12" r="9"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
      bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
      dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
      ul: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
      bar: '<path d="M18 20V10M12 20V4M6 20v-6"/>',
      trend: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
      zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      sync: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
      cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
      school: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/>',
      bank: '<path d="M12 2L2 7h20L12 2z"/><path d="M4 10v8M9 10v8M15 10v8M20 10v8"/><path d="M2 21h20"/>',
      folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
      cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
      tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/>',
      bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
      print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
      save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
      pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
      clip2: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
      clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/>',
      award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
      money: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
      spark: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
      phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
      mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
      home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
      chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      scale: '<path d="M12 3v18M5 8h14M3 14l2-6 2 6a2.5 2.5 0 0 1-4 0zm14 0l2-6 2 6a2.5 2.5 0 0 1-4 0z"/>',
      idcard: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2.2"/><path d="M5.5 16.5c.8-1.8 2.2-2.5 3.5-2.5s2.7.7 3.5 2.5"/><path d="M14.5 9.5h4M14.5 13.5h4"/>',
      video: '<rect x="2" y="5" width="15" height="14" rx="2"/><polygon points="22 7 17 12 22 17 22 7"/>',
      image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
      eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
      trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
      flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
      plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
      wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
      plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'
    };

    const MAP = {
      '📄': P.doc, '📑': P.doc, '📜': P.doc, '🧾': P.doc, '📐': P.doc,
      '📝': P.edit, '✏️': P.edit, '✏': P.edit, '✍️': P.edit, '✍': P.edit,
      '📋': P.clip,
      '🔒': P.lock, '🔐': P.lock, '🔓': P.unlock, '🔑': P.key,
      '🛡️': P.shield, '🛡': P.shield,
      '🌐': P.globe, '🕸️': P.globe, '🕸': P.globe,
      '👥': P.users, '👨‍🏫': P.users, '🧑‍🎓': P.users, '🤝': P.users, '👤': P.user, '👨': P.user, '🧑': P.user, '👔': P.user,
      '🔍': P.search, '🔎': P.search,
      '✅': P.check, '☑️': P.check,
      '⚠️': P.warn, '⚠': P.warn, '🚨': P.warn, '📢': P.bell, '🚩': P.flag,
      '⛔': P.ban, '❌': P.err,
      '💡': P.bulb,
      '📥': P.dl, '📤': P.ul, '⬇️': P.dl, '⬇': P.dl,
      '📊': P.bar, '📈': P.trend, '📉': P.trend,
      '⚡': P.zap, '🚀': P.zap, '🆕': P.zap, '🔥': P.zap,
      '🔄': P.sync, '🔁': P.sync, '🔀': P.sync,
      '📚': P.book, '📖': P.book, '📘': P.book, '📗': P.book, '📙': P.book,
      '🎓': P.cap, '🏫': P.school, '🏨': P.school, '🏛️': P.bank, '🏛': P.bank,
      '🗂️': P.folder, '🗂': P.folder, '📁': P.folder, '📂': P.folder, '🗃️': P.folder, '🗃': P.folder, '📦': P.folder,
      '📅': P.cal, '🗓️': P.cal, '🗓': P.cal,
      '🏷️': P.tag, '🏷': P.tag,
      '🔔': P.bell, '🖨️': P.print, '🖨': P.print,
      '💾': P.save, '📍': P.pin, '📌': P.pin, '📎': P.clip2,
      '⏱️': P.clock, '⏱': P.clock, '⏳': P.clock, '🕒': P.clock,
      '🏅': P.award, '🏆': P.award, '🥇': P.award, '🥈': P.award, '🥉': P.award, '🎖️': P.award, '👑': P.award,
      '💰': P.money, '💳': P.money,
      '✨': P.spark, '🎉': P.spark, '🎯': P.target, '🧩': P.target, '🤖': P.target,
      '📱': P.phone, '✉️': P.mail, '✉': P.mail, '📨': P.mail, '📬': P.mail, '📭': P.mail,
      '⚙️': P.gear, '⚙': P.gear, '🛠️': P.gear, '🛠': P.gear, '🏠': P.home, '💬': P.chat,
      '❓': P.help, '⚖️': P.scale, '⚖': P.scale, '🪪': P.idcard,
      '🎬': P.video, '🖼️': P.image, '🖼': P.image, '📷': P.image,
      '👁️': P.eye, '👁': P.eye, '🗑️': P.trash, '🗑': P.trash,
      '🔌': P.plug, '📶': P.wifi, '➕': P.plus
    };

    const keys = Object.keys(MAP).sort((a, b) => b.length - a.length);
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const RE = new RegExp('(' + keys.map(esc).join('|') + ')', 'g');
    const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'OPTION', 'TITLE', 'SVG', 'CODE', 'PRE']);

    function replaceInNode(root) {
      if (!root || SKIP_TAGS.has(root.nodeName)) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) {
        if (!n.parentElement) continue;
        if (SKIP_TAGS.has(n.parentElement.nodeName) || n.parentElement.closest('svg,script,style,select,textarea,input,.no-iconize')) continue;
        if (RE.test(n.nodeValue)) {
          RE.lastIndex = 0;
          nodes.push(n);
        }
      }
      nodes.forEach(textNode => {
        const val = textNode.nodeValue;
        const parts = val.split(RE);
        if (parts.length <= 1) return;
        const frag = document.createDocumentFragment();
        parts.forEach(part => {
          if (!part) return;
          if (MAP[part]) {
            const wrap = document.createElement('span');
            wrap.innerHTML = `<svg class="ico ico-inline" viewBox="0 0 24 24" aria-hidden="true">${MAP[part]}</svg>`;
            frag.appendChild(wrap.firstChild);
          } else {
            frag.appendChild(document.createTextNode(part));
          }
        });
        if (textNode.parentNode) textNode.parentNode.replaceChild(frag, textNode);
      });
    }

    replaceInNode(document.body);
    let rafId = null;
    const obs = new MutationObserver(() => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        replaceInNode(document.body);
      });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  // 全站自定义圆角下拉选择器（替代系统尖角蓝底原生 <select>）
  function initUnifiedZhSelects() {
    const isScreen = location.pathname.endsWith('screen.html') || location.href.includes('screen.html');
    const CHEV = '<svg class="zh-sel-arrow" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
    const CHK = '<svg class="zh-chk" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

    let portal = document.getElementById('zhSelPortal');
    if (!portal) {
      portal = document.createElement('div');
      portal.id = 'zhSelPortal';
      portal.className = 'zh-sel-portal' + (isScreen ? ' zh-sel-dark' : '');
      document.body.appendChild(portal);
    }

    let activeCtx = null;

    function closePortal() {
      if (activeCtx) {
        activeCtx.wrap.classList.remove('open');
        activeCtx = null;
      }
      portal.classList.remove('open');
    }

    function positionPortal(ctx) {
      const rect = ctx.trig.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const minW = Math.max(rect.width, 130);
      portal.style.minWidth = minW + 'px';
      portal.style.maxWidth = Math.min(vw - 16, Math.max(minW + 80, 320)) + 'px';
      portal.style.left = Math.max(8, Math.min(rect.left, vw - minW - 8)) + 'px';

      const estH = Math.min(280, Math.max(46, ctx.sel.options.length * 36 + 14));
      const spaceBelow = vh - rect.bottom - 10;
      const spaceAbove = rect.top - 10;
      if (spaceBelow >= estH || spaceBelow >= spaceAbove) {
        portal.style.top = (rect.bottom + 6) + 'px';
        portal.style.bottom = 'auto';
      } else {
        portal.style.top = 'auto';
        portal.style.bottom = (vh - rect.top + 6) + 'px';
      }
    }

    function openPortal(ctx) {
      if (ctx.sel.disabled) return;
      if (activeCtx && activeCtx === ctx) {
        closePortal();
        return;
      }
      closePortal();
      activeCtx = ctx;
      ctx.wrap.classList.add('open');
      portal.className = 'zh-sel-portal' + (isScreen ? ' zh-sel-dark' : '') + (ctx.isSm ? ' zh-sel-sm' : '');
      portal.innerHTML = Array.from(ctx.sel.options).map((o, idx) =>
        `<div class="zh-sel-opt${idx === ctx.sel.selectedIndex ? ' selected' : ''}${o.disabled ? ' disabled' : ''}" data-idx="${idx}"><span class="zh-sel-val">${o.textContent}</span>${CHK}</div>`
      ).join('');
      positionPortal(ctx);
      requestAnimationFrame(() => portal.classList.add('open'));
    }

    portal.addEventListener('click', e => {
      e.stopPropagation();
      const optEl = e.target.closest('.zh-sel-opt');
      if (!optEl || !activeCtx || optEl.classList.contains('disabled')) return;
      const idx = Number(optEl.dataset.idx);
      const sel = activeCtx.sel;
      if (sel.selectedIndex !== idx) {
        sel.selectedIndex = idx;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      activeCtx.syncLabel();
      closePortal();
    });

    function enhanceSelect(sel) {
      if (!sel || sel.__zhSelEnhanced) return;
      if (sel.multiple || (sel.size && sel.size > 1) || sel.classList.contains('no-zh-sel')) return;
      if (!sel.parentNode) return;

      const cs = window.getComputedStyle(sel);
      if (cs.display === 'none') return;

      sel.__zhSelEnhanced = true;
      const rect = sel.getBoundingClientRect();
      const isSm = (parseFloat(cs.height) > 0 && parseFloat(cs.height) <= 31) || sel.classList.contains('sel-sm') || sel.classList.contains('sm');
      const wrap = document.createElement('div');
      wrap.className = 'zh-sel' + (isSm ? ' zh-sel-sm' : '') + (isScreen ? ' zh-sel-dark' : '') + (sel.disabled ? ' is-disabled' : '');

      // 保持原有宽度布局（内联宽度 / 表单 100% / 筛选栏自适应）
      const inlineW = sel.style.width;
      const inFormBox = !!sel.closest('.form-item, .form-group, .f-row, .grid-2, .grid-3, .modal-body, .modal-bd, .drawer-bd, td');
      if (inlineW) {
        wrap.style.width = inlineW;
      } else if (inFormBox && (!rect.width || rect.width >= 160)) {
        wrap.style.width = '100%';
      } else if (rect.width > 0) {
        wrap.style.width = Math.max(Math.ceil(rect.width) + 12, 104) + 'px';
      } else {
        wrap.style.minWidth = '120px';
      }
      if (sel.style.flex) wrap.style.flex = sel.style.flex;

      const trig = document.createElement('button');
      trig.type = 'button';
      trig.className = 'zh-sel-trigger';
      const valSpan = document.createElement('span');
      valSpan.className = 'zh-sel-val';
      trig.appendChild(valSpan);
      trig.insertAdjacentHTML('beforeend', CHEV);

      const ctx = {
        sel, wrap, trig, isSm,
        syncLabel() {
          const cur = sel.options[sel.selectedIndex];
          valSpan.textContent = cur ? cur.textContent : '';
          wrap.classList.toggle('is-disabled', !!sel.disabled);
        }
      };

      trig.addEventListener('click', e => {
        e.stopPropagation();
        openPortal(ctx);
      });
      sel.addEventListener('change', () => ctx.syncLabel());

      // 将原生 select 保留在 wrap 内隐藏，确保 form / getElementById / onchange 100% 兼容
      sel.parentNode.insertBefore(wrap, sel);
      wrap.appendChild(trig);
      wrap.appendChild(sel);
      sel.classList.add('zh-sel-native');
      sel.__zhSelCtx = ctx;
      ctx.syncLabel();
    }

    function scanAll() {
      document.querySelectorAll('select').forEach(sel => {
        if (!sel.__zhSelEnhanced) {
          enhanceSelect(sel);
        } else if (sel.__zhSelCtx) {
          sel.__zhSelCtx.syncLabel();
        }
      });
    }

    scanAll();
    document.addEventListener('click', () => closePortal());
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closePortal(); });
    window.addEventListener('resize', () => { if (activeCtx) positionPortal(activeCtx); });
    window.addEventListener('scroll', e => { if (activeCtx && e.target !== portal) closePortal(); }, true);

    let rafSel = null;
    const obsSel = new MutationObserver(() => {
      if (rafSel) return;
      rafSel = requestAnimationFrame(() => {
        rafSel = null;
        scanAll();
      });
    });
    obsSel.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFrame);
  } else {
    initFrame();
  }

  // 朱砂云境统一模态对话框（彻底替代浏览器原生 confirm / prompt / alert）
  function openZhDialog(opts) {
    return new Promise(resolve => {
      const cfg = opts || {};
      const mode = cfg.mode || 'confirm'; // 'confirm' | 'prompt' | 'form'
      const escHtml = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const icoSvg = mode === 'confirm'
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>';

      let bodyHtml = '';
      if (cfg.message) {
        bodyHtml += `<div class="zh-dlg-msg">${escHtml(cfg.message)}</div>`;
      }
      if (mode === 'prompt') {
        const tag = cfg.multiline
          ? `<textarea class="zh-dlg-textarea" id="zhDlgInp" placeholder="${escHtml(cfg.placeholder || '')}">${escHtml(cfg.value || '')}</textarea>`
          : `<input class="zh-dlg-input" id="zhDlgInp" type="${escHtml(cfg.type || 'text')}" value="${escHtml(cfg.value || '')}" placeholder="${escHtml(cfg.placeholder || '')}">`;
        bodyHtml += `<div class="zh-dlg-field">${cfg.label ? `<label class="zh-dlg-label">${escHtml(cfg.label)}</label>` : ''}${tag}</div>`;
      } else if (mode === 'form' && Array.isArray(cfg.fields)) {
        bodyHtml += cfg.fields.map((f, idx) => {
          const id = 'zhDlgF_' + idx;
          const ctl = f.type === 'textarea'
            ? `<textarea class="zh-dlg-textarea" id="${id}" placeholder="${escHtml(f.placeholder || '')}">${escHtml(f.value || '')}</textarea>`
            : `<input class="zh-dlg-input" id="${id}" type="${escHtml(f.type || 'text')}" value="${escHtml(f.value || '')}" placeholder="${escHtml(f.placeholder || '')}" ${f.min != null ? `min="${f.min}"` : ''} ${f.max != null ? `max="${f.max}"` : ''}>`;
          return `<div class="zh-dlg-field"><label class="zh-dlg-label" for="${id}">${escHtml(f.label || '')}</label>${ctl}</div>`;
        }).join('');
      }

      const mask = document.createElement('div');
      mask.className = 'zh-dlg-mask';
      mask.innerHTML = `
        <div class="zh-dlg" role="dialog" aria-modal="true" style="${cfg.width ? 'width:' + cfg.width + 'px' : ''}">
          <div class="zh-dlg-hd">
            <div class="zh-dlg-title">
              <span class="zh-dlg-ico ${cfg.danger ? '' : 'gold'}">${icoSvg}</span>
              <span>${escHtml(cfg.title || (mode === 'confirm' ? '操作确认' : '信息录入'))}</span>
            </div>
            <button type="button" class="zh-dlg-close" aria-label="关闭">✕</button>
          </div>
          <div class="zh-dlg-bd">${bodyHtml}</div>
          <div class="zh-dlg-ft">
            ${cfg.hideCancel ? '' : `<button type="button" class="zh-dlg-btn cancel">${escHtml(cfg.cancelText || '取消')}</button>`}
            <button type="button" class="zh-dlg-btn ok">${escHtml(cfg.okText || '确定')}</button>
          </div>
        </div>`;

      document.body.appendChild(mask);
      requestAnimationFrame(() => mask.classList.add('open'));

      let closed = false;
      function close(val) {
        if (closed) return;
        closed = true;
        document.removeEventListener('keydown', onKey);
        mask.classList.remove('open');
        setTimeout(() => mask.remove(), 160);
        resolve(val);
      }

      function submit() {
        if (mode === 'confirm') {
          close(true);
        } else if (mode === 'prompt') {
          const inp = mask.querySelector('#zhDlgInp');
          close(inp ? inp.value : '');
        } else if (mode === 'form') {
          const out = {};
          (cfg.fields || []).forEach((f, idx) => {
            const el = mask.querySelector('#zhDlgF_' + idx);
            out[f.name] = el ? el.value : '';
          });
          close(out);
        }
      }

      function onKey(e) {
        if (e.key === 'Escape') close(mode === 'confirm' ? false : null);
        else if (e.key === 'Enter' && mode !== 'confirm') {
          if (e.target && e.target.tagName === 'TEXTAREA' && !e.ctrlKey) return;
          e.preventDefault();
          submit();
        }
      }

      mask.querySelector('.zh-dlg-close').addEventListener('click', () => close(mode === 'confirm' ? false : null));
      const cancelBtn = mask.querySelector('.zh-dlg-btn.cancel');
      if (cancelBtn) cancelBtn.addEventListener('click', () => close(mode === 'confirm' ? false : null));
      mask.querySelector('.zh-dlg-btn.ok').addEventListener('click', submit);
      mask.addEventListener('click', e => { if (e.target === mask) close(mode === 'confirm' ? false : null); });
      document.addEventListener('keydown', onKey);

      setTimeout(() => {
        const focusEl = mask.querySelector('#zhDlgInp, #zhDlgF_0, .zh-dlg-btn.ok');
        if (focusEl) {
          focusEl.focus();
          if (focusEl.select) focusEl.select();
        }
      }, 40);
    });
  }

  function zhConfirm(message, opts) {
    return openZhDialog(Object.assign({ mode: 'confirm', title: '操作确认', message }, opts));
  }
  function zhPrompt(message, defaultVal, opts) {
    return openZhDialog(Object.assign({ mode: 'prompt', title: '信息录入', message, value: defaultVal || '' }, opts));
  }
  function zhFormModal(opts) {
    return openZhDialog(Object.assign({ mode: 'form' }, opts));
  }

  global.toast = toast;
  global.$ = $;
  global.SYSTEM_NAVS = SYSTEM_NAVS;
  global.ensureTableResponsive = ensureTableResponsive;
  global.zhConfirm = zhConfirm;
  global.zhPrompt = zhPrompt;
  global.zhFormModal = zhFormModal;
})(window);

