/**
 * 教培系统全局数据状态中心 (Shared State & Rule Engine)
 * 遵循 PRD V1.0、需求说明书 V3.2、财务预算管理制度补充
 */

(function(global) {
  const STORAGE_KEY = 'TREA_SYSTEM_STORE_V2';

  // 默认初始数据（基于真实业务材料和PRD规范）
  const DEFAULT_DATA = {
    // 当前登录用户 (支持多角色快速切换)
    currentUser: {
      id: 'U101',
      name: '张三',
      dept: '教务管理办',
      role: '三级管理员', // 一级管理员(院领导), 二级管理员(处领导), 三级管理员(办训/带班), 组织员, 教研教师, 系统管理员, 安全保密管理员, 安全审计员
      roles: ['三级管理员', '班次管理员', '组织员'],
      managedClasses: ['B2503', 'B2505'],
      avatar: '张'
    },

    // 班次数据 (PRD 4.3-P01 真实模拟数据，覆盖党校班、政能班、专题研讨班、任职培训班全类别及各大业务司局)
    classes: [
      {
        id: 'B2503',
        name: '2503期处级干部进修班',
        cat: '党校班',
        target: '处级干部',
        host: '办公厅',
        dept: '教务管理办',
        days: 20,
        start: '2026-09-01',
        end: '2026-09-30',
        stuCount: 45,
        prog: 62,
        status: '在办', // 筹备, 在办, 待结班, 已结业, 已归档
        admin: '张三',
        headTeacher: '张三',
        budgetTotal: 185000,
        room: '教学大楼 301报告厅',
        courses: ['C01', 'C02', 'C03', 'C04'],
        archived: false
      },
      {
        id: 'B2505',
        name: '2505期青年干部培训班',
        cat: '政能班',
        target: '青年干部',
        host: '干部司',
        dept: '培训部',
        days: 30,
        start: '2026-09-08',
        end: '2026-10-20',
        stuCount: 48,
        prog: 40,
        status: '在办',
        admin: '张三',
        headTeacher: '李四',
        budgetTotal: 220000,
        room: '综合楼 201阶梯教室',
        courses: ['C01', 'C05', 'C06'],
        archived: false
      },
      {
        id: 'B2508',
        name: '2026年第1期驻外使领馆干部轮训班',
        cat: '任职培训班',
        target: '驻外使领馆干部',
        host: '干部司',
        dept: '培训部',
        days: 15,
        start: '2026-09-15',
        end: '2026-09-30',
        stuCount: 58,
        prog: 75,
        status: '在办',
        admin: '王五',
        headTeacher: '王五',
        budgetTotal: 195000,
        room: '教学大楼 501报告厅',
        courses: ['C01', 'C04', 'C06'],
        archived: false
      },
      {
        id: 'B2510',
        name: '2026年涉外法治能力建设专题研讨班',
        cat: '专题研讨班',
        target: '涉外法务骨干',
        host: '条法司',
        dept: '科研部',
        days: 12,
        start: '2026-09-10',
        end: '2026-09-22',
        stuCount: 35,
        prog: 90,
        status: '在办',
        admin: '赵六',
        headTeacher: '赵六',
        budgetTotal: 140000,
        room: '教学大楼 601研讨教室',
        courses: ['C03', 'C02'],
        archived: false
      },
      {
        id: 'B2506',
        name: '2506期驻外使节任职培训班',
        cat: '任职培训班',
        target: '驻外使节',
        host: '干部司',
        dept: '教务管理办',
        days: 15,
        start: '2026-10-12',
        end: '2026-10-30',
        stuCount: 32,
        prog: 0,
        status: '筹备',
        admin: '李四',
        headTeacher: '周组织员',
        budgetTotal: 160000,
        courses: ['C01', 'C03'],
        archived: false
      },
      {
        id: 'B2512',
        name: '2026年第2期国际传播与舆论应对专题班',
        cat: '专题研讨班',
        target: '宣传外事干部',
        host: '新闻司',
        dept: '科研部',
        days: 8,
        start: '2026-10-25',
        end: '2026-11-02',
        stuCount: 38,
        prog: 0,
        status: '筹备',
        admin: '李四',
        headTeacher: '李四',
        budgetTotal: 110000,
        courses: ['C05'],
        archived: false
      },
      {
        id: 'B2498',
        name: '2498期专题研讨班（多边外交实务）',
        cat: '专题研讨班',
        target: '司局级干部',
        host: '办公厅',
        dept: '科研部',
        days: 14,
        start: '2026-08-01',
        end: '2026-08-20',
        stuCount: 40,
        prog: 100,
        status: '待结班',
        admin: '王五',
        headTeacher: '王五',
        budgetTotal: 125000,
        courses: ['C02', 'C04'],
        archived: false
      },
      {
        id: 'B2495',
        name: '2026年涉外礼宾礼仪业务能力提升班',
        cat: '政能班',
        target: '外事礼宾干部',
        host: '礼宾司',
        dept: '培训部',
        days: 10,
        start: '2026-08-10',
        end: '2026-08-20',
        stuCount: 42,
        prog: 100,
        status: '待结班',
        admin: '张三',
        headTeacher: '张三',
        budgetTotal: 98000,
        courses: ['C04'],
        archived: false
      },
      {
        id: 'B2490',
        name: '2490期干部政能提升班',
        cat: '政能班',
        target: '处级干部',
        host: '机关党委',
        dept: '培训部',
        days: 20,
        start: '2026-06-10',
        end: '2026-07-05',
        stuCount: 50,
        prog: 100,
        status: '已结业',
        admin: '赵六',
        headTeacher: '钱老师',
        budgetTotal: 190000,
        courses: ['C01', 'C05'],
        archived: true
      },
      {
        id: 'B2488',
        name: '2026年领事保护实务与应急处突培训班',
        cat: '政能班',
        target: '领事干部',
        host: '领事司',
        dept: '培训部',
        days: 14,
        start: '2026-07-10',
        end: '2026-07-24',
        stuCount: 46,
        prog: 100,
        status: '已结业',
        admin: '王五',
        headTeacher: '王五',
        budgetTotal: 135000,
        courses: ['C03', 'C04'],
        archived: true
      },
      {
        id: 'B2485',
        name: '2485期外事干部英语强化研训班',
        cat: '专题研讨班',
        target: '青年干部',
        host: '干部司',
        dept: '教务管理办',
        days: 25,
        start: '2026-05-06',
        end: '2026-06-10',
        stuCount: 36,
        prog: 100,
        status: '已结业',
        admin: '张三',
        headTeacher: '张三',
        budgetTotal: 175000,
        courses: ['C04', 'C05'],
        archived: true
      },
      {
        id: 'B2482',
        name: '2026年春季学期司局级干部进修班',
        cat: '党校班',
        target: '司局级干部',
        host: '办公厅',
        dept: '教务管理办',
        days: 30,
        start: '2026-04-05',
        end: '2026-05-05',
        stuCount: 30,
        prog: 100,
        status: '已结业',
        admin: '李四',
        headTeacher: '李四',
        budgetTotal: 260000,
        courses: ['C01', 'C02', 'C06'],
        archived: true
      }
    ],

    // 课程体系与课程库 (PRD 4.2)
    courses: [
      { id: 'C01', name: '习近平外交思想核心要义深度解读', system: '习近平外交思想课程体系', type: '理论教学', field: '国际关系', level: '高阶', hours: 8, status: '启用', tag: '党性理论' },
      { id: 'C02', name: '大国外交与多边国际舞台博弈策略', system: '外交实务与战略研判体系', type: '案例教学', field: '多边外交', level: '高阶', hours: 6, status: '启用', tag: '案例实训' },
      { id: 'C03', name: '涉外法律合规与国家海外利益保护', system: '涉外法治保障课程体系', type: '政策解读', field: '涉外法治', level: '中阶', hours: 4, status: '启用', tag: '政策法规' },
      { id: 'C04', name: '高层外事礼仪、礼宾排序与涉外谈判实务', system: '外事实践能力进阶体系', type: '技能训练', field: '外事礼仪', level: '高阶', hours: 6, status: '启用', tag: '业务技能' },
      { id: 'C05', name: '突发外事舆情应对与多语种新闻发布', system: '公共外交与战略传播体系', type: '案例教学', field: '公共外交', level: '中阶', hours: 4, status: '启用', tag: '案例实训' },
      { id: 'C06', name: '驻外使领馆基层党建与干部心理调适', system: '干部队伍政治建设体系', type: '党性教育', field: '政治建设', level: '初阶', hours: 4, status: '启用', tag: '党性理论' }
    ],

    // 排课与日历数据 (PRD 4.3-P04/P05 状态机: 草稿/审核中/已排课/审批驳回/已作废)
    schedules: [
      {
        id: 'SCH-001',
        classId: 'B2503',
        className: '2503期处级干部进修班',
        courseId: 'C01',
        courseName: '习近平外交思想核心要义深度解读',
        teacherId: 'T01',
        teacherName: '欧阳文华 (特聘教授)',
        roomId: 'R101',
        roomName: '第一多媒体阶梯报告厅',
        date: '2026-09-25',
        timeSlot: '上午 08:30-11:30',
        dayIndex: 4, // 0~4 周一至周五
        period: 'am1',
        hours: 3,
        status: '已排课', // 正式锁定
        approvalId: 'APV-2026-001',
        remark: '开班第一讲，院领导巡课'
      },
      {
        id: 'SCH-002',
        classId: 'B2503',
        className: '2503期处级干部进修班',
        courseId: 'C04',
        courseName: '高层外事礼仪、礼宾排序与涉外谈判实务',
        teacherId: 'T02',
        teacherName: '司马仪 (前资深大使)',
        roomId: 'R203',
        roomName: '外事实战研讨模拟厅',
        date: '2026-09-25',
        timeSlot: '下午 14:00-17:00',
        dayIndex: 4,
        period: 'pm1',
        hours: 3,
        status: '审核中', // 预锁定
        approvalId: 'APV-2026-003',
        remark: '待处领导审核排课单'
      },
      {
        id: 'SCH-003',
        classId: 'B2503',
        className: '2503期处级干部进修班',
        courseId: 'C02',
        courseName: '大国外交与多边国际舞台博弈策略',
        teacherId: 'T03',
        teacherName: '诸葛宏 (外交研究所)',
        roomId: 'R102',
        roomName: '第二阶梯教室',
        date: '2026-09-28',
        timeSlot: '上午 08:30-11:30',
        dayIndex: 0,
        period: 'am1',
        hours: 3,
        status: '草稿',
        approvalId: null,
        remark: '教务拟排课'
      }
    ],

    // 审批单列表 (PRD 4.9 审批中心: 排课/预算/请假/调课)
    approvals: [
      {
        id: 'APV-2026-001',
        type: '排课审批',
        title: '2503班 09-25 上午 排课申请 (欧阳文华 / 报告厅)',
        classId: 'B2503',
        applicant: '张三 (办训人员)',
        submitTime: '2026-09-22 09:30',
        level: '二级审批 (处领导)',
        currentApprover: '处领导',
        status: '已通过',
        amount: null,
        detail: {
          course: '习近平外交思想核心要义深度解读',
          teacher: '欧阳文华 (特聘教授)',
          room: '第一多媒体阶梯报告厅',
          time: '2026-09-25 08:30-11:30'
        },
        logs: [
          { time: '2026-09-22 09:30', user: '张三', action: '提交排课申请单 (预锁定资源)' },
          { time: '2026-09-22 14:15', user: '李处长 (二级管理员)', action: '审批通过 (资源转为正式锁定)' }
        ]
      },
      {
        id: 'APV-2026-002',
        type: '预算特批',
        title: '2503期处级干部进修班 编制预算 (含超标特批与总额特批)',
        classId: 'B2503',
        applicant: '张三 (三级管理员)',
        submitTime: '2026-09-24 16:40',
        level: '一级审批 (院领导特批)', // >5万或含特批项
        currentApprover: '院领导',
        status: '待审批',
        amount: 185000,
        overLimitItems: ['住宿费(需特批): 单间420元/天(标准≤350)', '总额>5万元(自动追加一级审批)'],
        detail: {
          total: 185000,
          reason: '因班次学员含司局级外聘指导及重点涉外保密考察，需单间封闭住宿并含现场教学调研。'
        },
        logs: [
          { time: '2026-09-24 16:40', user: '张三', action: '录入明细并通过规则引擎硬校验，提交特批申请' },
          { time: '2026-09-24 17:30', user: '李处长 (二级处领导)', action: '处领导初审通过，根据制度自动升级路由至院领导特批' }
        ]
      },
      {
        id: 'APV-2026-003',
        type: '排课审批',
        title: '2503班 09-25 下午 排课申请 (司马仪 / 实战模拟厅)',
        classId: 'B2503',
        applicant: '张三 (办训人员)',
        submitTime: '2026-09-24 10:15',
        level: '二级审批 (处领导)',
        currentApprover: '李处长',
        status: '待审批',
        amount: null,
        detail: {
          course: '高层外事礼仪、礼宾排序与涉外谈判实务',
          teacher: '司马仪 (前资深大使)',
          room: '外事实战研讨模拟厅',
          time: '2026-09-25 14:00-17:00'
        },
        logs: [
          { time: '2026-09-24 10:15', user: '张三', action: '提交排课申请单 (已预锁定实战模拟厅及司马仪老师)' }
        ]
      },
      {
        id: 'APV-2026-004',
        type: '请假审批',
        title: '学员陈志强 2503班 09-26 事假 1 天申请',
        classId: 'B2503',
        applicant: '张三 (带班组织员代录)',
        submitTime: '2026-09-24 14:20',
        level: '二级审批 (处领导)',
        currentApprover: '李处长',
        status: '待审批',
        amount: null,
        detail: {
          student: '陈志强 (北美大洋洲司 · 调研员)',
          days: 1,
          date: '2026-09-26',
          reason: '派出单位紧急涉外重要公务磋商'
        },
        logs: [
          { time: '2026-09-24 14:20', user: '张三', action: '组织员依据派员单位公函录入请假申请' }
        ]
      }
    ],

    // 预算管控明细 (PRD 6.2 专项二 & 财务预算管理制度补充 V1.1 完整 9 科目)
    budgets: {
      'B2503': {
        totalLimit: 200000,
        approvedTotal: 158950,
        spentTotal: 112500,
        isLocked: true,
        frozen: false,
        auditStatus: '待审计', // 无需审计 | 待审计 | 已出具意见
        auditOpinion: '',
        auditBy: '',
        auditTime: '',
        settleNotes: '住宿费通过院内协议价统筹节约 ¥6,300；其余各科目执行节奏正常。',
        classParams: {
          students: 45,
          staff: 3,
          days: 20,
          nights: 19,
          rooms: 14,
          roomPrice: 340,
          mealPrice: 140,
          materialPrice: 140,
          teacherHighDays: 18,
          teacherHighRate: 500,
          teacherMidDays: 10,
          teacherMidRate: 300,
          teacherTravel: 4500,
          venueExternal: false
        },
        items: [
          {
            code: 'FY-001', name: '师资费', standard: '副高及以上≤500元/人天，中级≤300', control: '禁止提交',
            source: 'auto', autoAmount: 16500, budget: 16500, spent: 14000, status: '正常',
            formula: '副高18人天×¥500 + 中级10人天×¥300 + 异地差旅¥4,500',
            params: { highDays: 18, highRate: 500, midDays: 10, midRate: 300, travel: 4500 },
            editReason: '', remark: '正高/副高及中级授课课酬与异地差旅'
          },
          {
            code: 'FY-002', name: '住宿费', standard: '≤350元/间天', control: '需特批',
            source: 'adjusted', autoAmount: 90440, budget: 86000, spent: 62000, status: '正常',
            formula: '14间 × 19晚 × ¥340/间天（院内协议统筹微调）',
            params: { rooms: 14, nights: 19, unitPrice: 340 },
            editReason: '3名京内学员走读不住宿，按协议打包价调减 ¥4,440', remark: '京外学员集中住宿'
          },
          {
            code: 'FY-003', name: '伙食费', standard: '≤150元/人天', control: '禁止提交',
            source: 'auto', autoAmount: 33600, budget: 33600, spent: 22500, status: '正常',
            formula: '(45学员+3工作人员) × 5有效用餐日折算 × ¥140/人天',
            params: { persons: 48, days: 5, unitPrice: 140 },
            editReason: '', remark: '学院机关食堂自助餐+工作简餐'
          },
          {
            code: 'FY-004', name: '场地费', standard: '≤总预算30%', control: '需特批',
            source: 'auto', autoAmount: 0, budget: 0, spent: 0, status: '正常',
            formula: '全部使用院内教学大楼 301 报告厅（自有场地 ¥0）',
            params: { external: false, days: 0, unitPrice: 0, deviceFee: 0, compareCount: 3, venueName: '院内301报告厅' },
            editReason: '', remark: '优先使用院内场地'
          },
          {
            code: 'FY-005', name: '资料费', standard: '≤200元/人', control: '禁止提交',
            source: 'auto', autoAmount: 6300, budget: 6300, spent: 5500, status: '正常',
            formula: '45人 × (教材讲义¥110 + 文具套装¥30)',
            params: { persons: 45, bookPrice: 110, stationeryPrice: 30 },
            editReason: '', remark: '教材讲义印制与学习文具套装'
          },
          {
            code: 'FY-006', name: '交通费', standard: '市内≤100元/人次', control: '禁止提交',
            source: 'manual', autoAmount: 0, budget: 5700, spent: 3500, status: '正常',
            formula: '接送机大巴 2趟×¥1,500 + 市内交通 45人次×¥60',
            manualRows: [
              { label: '机场/车站大巴接送', qty: 2, unit: '趟', price: 1500 },
              { label: '市内公共交通补贴', qty: 45, unit: '人次', price: 60 }
            ],
            editReason: '', remark: '统一大巴接送与市内交通'
          },
          {
            code: 'FY-007', name: '其他费用', standard: '≤总预算10%', control: '常规校验',
            source: 'manual', autoAmount: 0, budget: 3350, spent: 1500, status: '正常',
            formula: '文印费¥1,200 + 参训意外险45×¥30 + 医护保障¥800',
            manualRows: [
              { label: '试卷与结业证书文印费', qty: 1, unit: '批', price: 1200 },
              { label: '参训人员意外险', qty: 45, unit: '人', price: 30 },
              { label: '课堂医护保障费', qty: 1, unit: '期', price: 800 }
            ],
            editReason: '', remark: '文印、保险及医护保障'
          },
          {
            code: 'FY-008', name: '公务接待费', standard: '≤总预算5%', control: '需特批',
            source: 'manual', autoAmount: 0, budget: 2500, spent: 1000, status: '正常',
            formula: '特邀嘉宾工作餐 25人次×¥100（公函：外培函〔2026〕18号）',
            manualRows: [
              { label: '开班/结业特邀嘉宾工作餐（外培函〔2026〕18号）', qty: 25, unit: '人次', price: 100 }
            ],
            editReason: '', remark: '严格执行外事接待规定与公函清单'
          },
          {
            code: 'FY-009', name: '调研考察费', standard: '≤总预算15%', control: '需特批',
            source: 'manual', autoAmount: 0, budget: 5000, spent: 2500, status: '正常',
            formula: '现场教学点门票讲解¥2,600 + 调研大巴¥2,400',
            manualRows: [
              { label: '现场教学点门票及专业讲解费', qty: 2, unit: '场', price: 1300 },
              { label: '现场调研大巴租车费', qty: 2, unit: '趟', price: 1200 }
            ],
            editReason: '', remark: '现场教学点调研考察'
          }
        ],
        bills: [
          { id: 'BL-01', item: '师资费', amount: 14000, vendor: '专家劳务课酬发放表(9人)', invoiceNo: 'FP20260901', time: '2026-09-10', note: '第一至三周专家授课劳务费', attachments: ['正式发票', '师资课酬签收单', '银行转账凭证'], status: '已核销' },
          { id: 'BL-02', item: '住宿费', amount: 62000, vendor: '京西外事宾馆结算中心', invoiceNo: 'FP20260915', time: '2026-09-16', note: '京外学员集中住宿费阶段结算', attachments: ['正式发票', '银行转账凭证', '供应商合同及验收单'], status: '已核销' },
          { id: 'BL-03', item: '伙食费', amount: 22500, vendor: '学院机关食堂财务室', invoiceNo: 'FP20260920', time: '2026-09-21', note: '学员自助餐与工作简餐结算', attachments: ['正式发票', '签到表'], status: '已核销' },
          { id: 'BL-04', item: '资料费', amount: 5500, vendor: '部机关印刷厂', invoiceNo: 'FP20260904', time: '2026-09-05', note: '外交专题讲义与文具包印制', attachments: ['正式发票', '供应商合同及验收单'], status: '已核销' },
          { id: 'BL-05', item: '交通费', amount: 3500, vendor: '外事车队调度中心', invoiceNo: 'FP20260912', time: '2026-09-13', note: '接送机大巴与市内集体乘车', attachments: ['正式发票', '银行转账凭证'], status: '已核销' },
          { id: 'BL-06', item: '其他费用', amount: 1500, vendor: '中保财险团体业务部', invoiceNo: 'FP20260902', time: '2026-09-03', note: '45名学员参训意外险保单', attachments: ['正式发票', '银行转账凭证'], status: '已核销' },
          { id: 'BL-07', item: '公务接待费', amount: 1000, vendor: '学院外事餐厅', invoiceNo: 'FP20260908', time: '2026-09-08', note: '开班仪式嘉宾工作餐（外培函〔2026〕18号）', attachments: ['正式发票', '签到表'], status: '已核销' },
          { id: 'BL-08', item: '调研考察费', amount: 2500, vendor: '外事现场教学基地管理处', invoiceNo: 'FP20260918', time: '2026-09-19', note: '现场教学点讲解费及调研用车', attachments: ['正式发票', '供应商合同及验收单'], status: '已核销' }
        ]
      }
    },

    // 学员数据（含外事干部职级、政治礼宾顺序权重、考勤情况、成绩与照片）
    students: [
      { id: 'S101', name: '王振华', gender: '男', dept: '外交部办公厅', title: '正处长 / 一级调研员', rankLevel: 1, rankWeight: 98, phone: '13800010001', idCard: '110101197801011111', photo: '👤', attendRate: 100, score: 96, certNo: 'WJ-2026-0901', status: '在训' },
      { id: 'S102', name: '陈志强', gender: '男', dept: '北美大洋洲司', title: '副司长 / 巡视员', rankLevel: 0, rankWeight: 100, phone: '13800010002', idCard: '110101197505052222', photo: '👤', attendRate: 92, score: 94, certNo: 'WJ-2026-0902', status: '请假中' },
      { id: 'S103', name: '赵雅芝', gender: '女', dept: '欧洲司二处', title: '处长 / 一级调研员', rankLevel: 1, rankWeight: 97, phone: '13800010003', idCard: '110101198003033333', photo: '👤', attendRate: 100, score: 98, certNo: 'WJ-2026-0903', status: '在训' },
      { id: 'S104', name: '李建立', gender: '男', dept: '亚洲司一处', title: '副处长 / 二级调研员', rankLevel: 2, rankWeight: 89, phone: '13800010004', idCard: '110101198207074444', photo: '👤', attendRate: 98, score: 91, certNo: 'WJ-2026-0904', status: '在训' },
      { id: 'S105', name: '孙梅', gender: '女', dept: '国际司多边处', title: '副处长 / 二级调研员', rankLevel: 2, rankWeight: 88, phone: '13800010005', idCard: '110101198309095555', photo: '👤', attendRate: 100, score: 95, certNo: 'WJ-2026-0905', status: '在训' },
      { id: 'S106', name: '周立峰', gender: '男', dept: '边界与海洋事务司', title: '三级调研员', rankLevel: 3, rankWeight: 82, phone: '13800010006', idCard: '110101198511116666', photo: '👤', attendRate: 95, score: 87, certNo: 'WJ-2026-0906', status: '在训' },
      { id: 'S107', name: '钱文波', gender: '男', dept: '领事司涉外安全处', title: '三级调研员', rankLevel: 3, rankWeight: 81, phone: '13800010007', idCard: '110101198612127777', photo: '👤', attendRate: 100, score: 89, certNo: 'WJ-2026-0907', status: '在训' },
      { id: 'S108', name: '郑小敏', gender: '女', dept: '新闻司发布处', title: '四级调研员', rankLevel: 4, rankWeight: 75, phone: '13800010008', idCard: '110101198804048888', photo: '👤', attendRate: 100, score: 92, certNo: 'WJ-2026-0908', status: '在训' },
      { id: 'S109', name: '韩雪', gender: '女', dept: '外事翻译司', title: '高级翻译 / 副处级', rankLevel: 2, rankWeight: 86, phone: '13800010009', idCard: '110101198708089999', photo: '👤', attendRate: 100, score: 99, certNo: 'WJ-2026-0909', status: '在训' },
      { id: 'S110', name: '吴天豪', gender: '男', dept: '驻美使馆政治处', title: '一等秘书 / 副处级', rankLevel: 2, rankWeight: 87, phone: '13800010010', idCard: '110101198402020000', photo: '👤', attendRate: 90, score: 88, certNo: 'WJ-2026-0910', status: '在训' }
    ],

    // 师资库与分级分类标签 (PRD 4.6 & 6.1 专项一)
    teachers: [
      { id: 'T01', name: '欧阳文华', title: '特聘教授 / 博士生导师', dept: '中国国际问题研究院', field: '国际战略、习近平外交思想', levelTag: '国家部委级', domainTag: '外交理论', score: 9.8, hoursTotal: 120, status: '空闲' },
      { id: 'T02', name: '司马仪', title: '前驻外资深特命全权大使', dept: '外交部政策规划司退休干部', field: '大国外交、礼宾礼仪、涉外谈判', levelTag: '系统外事级', domainTag: '外事礼仪', score: 9.9, hoursTotal: 86, status: '空闲' },
      { id: 'T03', name: '诸葛宏', title: '研究员 / 所长', dept: '国际战略研究所', field: '多边安全、全球治理、博弈推演', levelTag: '高校科研级', domainTag: '案例实战', score: 9.5, hoursTotal: 64, status: '空闲' },
      { id: 'T04', name: '端木清', title: '教授', dept: '外交学院涉外法治研究中心', field: '涉外法律、海外利益安保', levelTag: '院内骨干级', domainTag: '涉外法治', score: 9.6, hoursTotal: 92, status: '空闲' }
    ],

    // 教室与智能人脸考勤门禁设备 (PRD 4.8 & 6.6 专项六)
    rooms: [
      { id: 'R101', name: '第一多媒体阶梯报告厅', capacity: 120, deviceId: 'DEV-FAC-01', location: '教学楼5层中区', status: '空闲', faceSyncStatus: '已同步(45人底库已下发)' },
      { id: 'R102', name: '第二阶梯教室', capacity: 80, deviceId: 'DEV-FAC-02', location: '教学楼5层西区', status: '空闲', faceSyncStatus: '已同步' },
      { id: 'R203', name: '外事实战研讨模拟厅', capacity: 50, deviceId: 'DEV-FAC-03', location: '教学楼6层研讨区', status: '已排课占用', faceSyncStatus: '已同步(45人底库已下发)' }
    ],

    // 三员用户与权限互斥配置 (PRD 6.3 专项三)
    threeUsers: [
      { id: 'SEC-01', name: '刘系统 (系统管理员)', type: '系统管理员', dept: '信息技术处', account: 'admin_sys', duties: '负责软硬件维护、网络监控、数据库配置', status: '在职' },
      { id: 'SEC-02', name: '陈保密 (安全保密管理员)', type: '安全保密管理员', dept: '保密办公室', account: 'admin_sec', duties: '负责用户账号开通、角色权限审批、分保密钥管控', status: '在职' },
      { id: 'SEC-03', name: '张审计 (安全审计员)', type: '安全审计员', dept: '纪检监督室', account: 'admin_aud', duties: '负责全系统操作日志审计、三员异常互斥监控、敏感访问追踪', status: '在职' }
    ],

    // 审计复核记录
    auditRecords: [
      { id: 'AUD-01', time: '2026-09-24 11:20', operator: '陈保密 (安全保密管理员)', target: '新增张三为班次管理员', reviewer: '张审计 (安全审计员)', status: '复核通过', result: '无互斥风险' },
      { id: 'AUD-02', time: '2026-09-20 15:40', operator: '刘系统 (系统管理员)', target: '注销备用考勤终端DEV-99', reviewer: '张审计 (安全审计员)', status: '复核通过', result: '双人核准' }
    ]
  };

  class TreaStore {
    constructor() {
      this.init();
    }

    init() {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        this.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
        this.save();
      } else {
        try {
          this.data = JSON.parse(stored);
          if (!this.data.classes || this.data.classes.length < 12) {
            this.data.classes = JSON.parse(JSON.stringify(DEFAULT_DATA.classes));
            this.save();
          }
        } catch (e) {
          console.error('Store parse error, resetting:', e);
          this.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
          this.save();
        }
      }
    }

    save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    }

    reset() {
      this.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
      this.save();
    }

    getBudget(classId) {
      if (!this.data.budgets) this.data.budgets = {};
      if (this.data.budgets[classId]) {
        const cur = this.data.budgets[classId];
        // 无损迁移旧缓存：补齐 FY-007、source/formula/params 及审计字段
        if (cur.items && !cur.items.some(it => it.code === 'FY-007')) {
          const idx6 = cur.items.findIndex(it => it.code === 'FY-006');
          cur.items.splice(idx6 >= 0 ? idx6 + 1 : cur.items.length, 0, {
            code: 'FY-007', name: '其他费用', standard: '≤总预算10%', control: '常规校验',
            source: 'manual', autoAmount: 0, budget: 3000, spent: 1200, status: '正常',
            formula: '文印费¥1,200 + 意外险¥1,000 + 医护¥800',
            manualRows: [
              { label: '试卷证书文印费', qty: 1, unit: '批', price: 1200 },
              { label: '参训意外险与医护', qty: 1, unit: '期', price: 1800 }
            ],
            editReason: '', remark: '文印、保险及医护保障'
          });
        }
        const autoCodes = ['FY-001', 'FY-002', 'FY-003', 'FY-004', 'FY-005'];
        (cur.items || []).forEach(it => {
          if (!it.source) it.source = autoCodes.includes(it.code) ? 'auto' : 'manual';
          if (typeof it.autoAmount !== 'number') it.autoAmount = it.source === 'manual' ? 0 : (it.budget || 0);
          if (!it.formula) it.formula = it.remark || '按制度标准测算';
          if (!it.editReason) it.editReason = '';
          if (it.source === 'manual' && !it.manualRows) {
            it.manualRows = [{ label: it.remark || (it.name + '明细'), qty: 1, unit: '项', price: it.budget || 0 }];
          }
        });
        if (!cur.classParams) {
          const cls = this.getClass(classId);
          const stu = cls ? (cls.stuCount || 40) : 45;
          const days = cls ? (cls.days || 15) : 20;
          cur.classParams = {
            students: stu, staff: 3, days: days, nights: Math.max(1, days - 1),
            rooms: Math.max(6, Math.round(stu * 0.3)), roomPrice: 340,
            mealPrice: 140, materialPrice: 140,
            teacherHighDays: Math.max(6, Math.round(days * 0.8)), teacherHighRate: 500,
            teacherMidDays: Math.max(4, Math.round(days * 0.4)), teacherMidRate: 300,
            teacherTravel: 3000, venueExternal: false
          };
        }
        if (typeof cur.frozen !== 'boolean') cur.frozen = false;
        const tot = (cur.items || []).reduce((s, x) => s + (x.budget || 0), 0);
        if (!cur.auditStatus) cur.auditStatus = tot >= 100000 ? '待审计' : '无需审计';
        if (typeof cur.auditOpinion !== 'string') cur.auditOpinion = '';
        if (typeof cur.settleNotes !== 'string') cur.settleNotes = '';
        return cur;
      }
      const cls = this.getClass(classId);
      const stu = cls ? (cls.stuCount || 40) : 40;
      const days = cls ? (cls.days || 12) : 12;
      const nights = Math.max(1, days - 1);
      const rooms = Math.max(6, Math.round(stu * 0.35));
      const hDays = Math.max(6, Math.round(days * 0.8));
      const mDays = Math.max(4, Math.round(days * 0.4));
      const mealDays = Math.max(3, Math.round(days * 0.35));
      const f1 = hDays * 500 + mDays * 300 + 3000;
      const f2 = rooms * nights * 340;
      const f3 = (stu + 3) * mealDays * 140;
      const f5 = stu * 140;
      const f6 = 3000 + stu * 50;
      const f7 = 1200 + stu * 30;
      const f8 = 2000;
      const f9 = 4500;
      const total = f1 + f2 + f3 + f5 + f6 + f7 + f8 + f9;
      const ratio = cls && cls.status === '已结业' ? 0.94 : (cls && cls.status === '在办' ? Math.min(0.85, (cls.prog || 55) / 100) : (cls && cls.status === '待结班' ? 0.90 : 0));
      const mkSpent = v => Math.round(v * ratio / 100) * 100;
      const items = [
        { code: 'FY-001', name: '师资费', standard: '副高及以上≤500元/人天，中级≤300', control: '禁止提交', source: 'auto', autoAmount: f1, budget: f1, spent: mkSpent(f1), status: '正常', formula: `副高${hDays}人天×¥500 + 中级${mDays}人天×¥300 + 异地差旅¥3,000`, params: { highDays: hDays, highRate: 500, midDays: mDays, midRate: 300, travel: 3000 }, editReason: '', remark: '专家授课课酬与差旅' },
        { code: 'FY-002', name: '住宿费', standard: '≤350元/间天', control: '需特批', source: 'auto', autoAmount: f2, budget: f2, spent: mkSpent(f2), status: '正常', formula: `${rooms}间 × ${nights}晚 × ¥340/间天`, params: { rooms, nights, unitPrice: 340 }, editReason: '', remark: '学院学员集中住宿' },
        { code: 'FY-003', name: '伙食费', standard: '≤150元/人天', control: '禁止提交', source: 'auto', autoAmount: f3, budget: f3, spent: mkSpent(f3), status: '正常', formula: `(${stu}学员+3工作人员) × ${mealDays}有效用餐日 × ¥140/人天`, params: { persons: stu + 3, days: mealDays, unitPrice: 140 }, editReason: '', remark: '学员自助餐+工作简餐' },
        { code: 'FY-004', name: '场地费', standard: '≤总预算30%', control: '需特批', source: 'auto', autoAmount: 0, budget: 0, spent: 0, status: '正常', formula: '全部使用院内教室/报告厅（自有场地 ¥0）', params: { external: false, days: 0, unitPrice: 0, deviceFee: 0, compareCount: 3, venueName: '院内教室' }, editReason: '', remark: '院内自有场地' },
        { code: 'FY-005', name: '资料费', standard: '≤200元/人', control: '禁止提交', source: 'auto', autoAmount: f5, budget: f5, spent: mkSpent(f5), status: '正常', formula: `${stu}人 × (教材讲义¥110 + 文具套装¥30)`, params: { persons: stu, bookPrice: 110, stationeryPrice: 30 }, editReason: '', remark: '教材讲义与文具套装' },
        { code: 'FY-006', name: '交通费', standard: '市内≤100元/人次', control: '禁止提交', source: 'manual', autoAmount: 0, budget: f6, spent: mkSpent(f6), status: '正常', formula: `接送大巴 2趟×¥1,500 + 市内交通 ${stu}人次×¥50`, manualRows: [{ label: '接送机/站大巴', qty: 2, unit: '趟', price: 1500 }, { label: '市内交通补贴', qty: stu, unit: '人次', price: 50 }], editReason: '', remark: '统一大巴接送' },
        { code: 'FY-007', name: '其他费用', standard: '≤总预算10%', control: '常规校验', source: 'manual', autoAmount: 0, budget: f7, spent: mkSpent(f7), status: '正常', formula: `文印费¥1,200 + 意外险${stu}人×¥30`, manualRows: [{ label: '试卷证书文印费', qty: 1, unit: '批', price: 1200 }, { label: '参训意外险', qty: stu, unit: '人', price: 30 }], editReason: '', remark: '文印与意外险' },
        { code: 'FY-008', name: '公务接待费', standard: '≤总预算5%', control: '需特批', source: 'manual', autoAmount: 0, budget: f8, spent: mkSpent(f8), status: '正常', formula: '开班/结业特邀嘉宾工作餐 20人次×¥100', manualRows: [{ label: '特邀嘉宾工作餐', qty: 20, unit: '人次', price: 100 }], editReason: '', remark: '严格执行外事接待规定' },
        { code: 'FY-009', name: '调研考察费', standard: '≤总预算15%', control: '需特批', source: 'manual', autoAmount: 0, budget: f9, spent: mkSpent(f9), status: '正常', formula: '现场教学点门票讲解与调研用车', manualRows: [{ label: '现场教学点门票讲解', qty: 1, unit: '场', price: 2500 }, { label: '调研大巴租车', qty: 1, unit: '趟', price: 2000 }], editReason: '', remark: '现场教学点调研考察' }
      ];
      const spent = items.reduce((s, it) => s + it.spent, 0);
      const bg = {
        totalLimit: Math.round(total * 1.1),
        approvedTotal: total,
        spentTotal: spent,
        isLocked: cls ? cls.status !== '筹备' : false,
        frozen: false,
        auditStatus: total >= 100000 ? (cls && cls.status === '已结业' ? '已出具意见' : '待审计') : '无需审计',
        auditOpinion: (total >= 100000 && cls && cls.status === '已结业') ? '经财务处复核，票据齐全、开支合规，同意结案归档。' : '',
        auditBy: (total >= 100000 && cls && cls.status === '已结业') ? '财务处 · 赵审计' : '',
        auditTime: (total >= 100000 && cls && cls.status === '已结业') ? (cls.end || '2026-09-28') : '',
        settleNotes: '',
        classParams: {
          students: stu, staff: 3, days, nights, rooms, roomPrice: 340,
          mealPrice: 140, materialPrice: 140,
          teacherHighDays: hDays, teacherHighRate: 500,
          teacherMidDays: mDays, teacherMidRate: 300,
          teacherTravel: 3000, venueExternal: false
        },
        items,
        bills: spent > 0 ? [
          { id: 'BL-' + (classId || '01') + '-1', item: '师资费', amount: mkSpent(f1), vendor: '专家劳务报酬发放汇总表', invoiceNo: 'FP2026' + (classId || '01') + '1', time: (cls ? cls.start : '2026-09-10'), note: '授课专家劳务费阶段核销', attachments: ['正式发票', '师资课酬签收单'], status: '已核销' },
          { id: 'BL-' + (classId || '01') + '-2', item: '住宿费', amount: mkSpent(f2), vendor: '学院培训保障中心', invoiceNo: 'FP2026' + (classId || '01') + '2', time: (cls ? cls.start : '2026-09-15'), note: '集中住宿费阶段结算', attachments: ['正式发票', '银行转账凭证'], status: '已核销' }
        ] : []
      };
      this.data.budgets[classId] = bg;
      this.save();
      return bg;
    }

    // 一键按公式自动重算 A 类科目预算（保留 B 类人工录入科目）
    autoCalculateBudget(classId, customParams = null) {
      const bg = this.getBudget(classId);
      const cp = customParams ? { ...bg.classParams, ...customParams } : bg.classParams;
      bg.classParams = cp;
      const mealDays = Math.max(3, Math.round(cp.days * 0.25));
      const calcMap = {
        'FY-001': {
          amount: (cp.teacherHighDays || 12) * (cp.teacherHighRate || 500) + (cp.teacherMidDays || 8) * (cp.teacherMidRate || 300) + (cp.teacherTravel || 3000),
          formula: `副高${cp.teacherHighDays}人天×¥${cp.teacherHighRate} + 中级${cp.teacherMidDays}人天×¥${cp.teacherMidRate} + 异地差旅¥${cp.teacherTravel}`,
          params: { highDays: cp.teacherHighDays, highRate: cp.teacherHighRate, midDays: cp.teacherMidDays, midRate: cp.teacherMidRate, travel: cp.teacherTravel }
        },
        'FY-002': {
          amount: (cp.rooms || 10) * (cp.nights || 10) * (cp.roomPrice || 340),
          formula: `${cp.rooms}间 × ${cp.nights}晚 × ¥${cp.roomPrice}/间天`,
          params: { rooms: cp.rooms, nights: cp.nights, unitPrice: cp.roomPrice }
        },
        'FY-003': {
          amount: ((cp.students || 40) + (cp.staff || 3)) * mealDays * (cp.mealPrice || 140),
          formula: `(${cp.students}学员+${cp.staff}工作人员) × ${mealDays}有效用餐日 × ¥${cp.mealPrice}/人天`,
          params: { persons: (cp.students || 40) + (cp.staff || 3), days: mealDays, unitPrice: cp.mealPrice }
        },
        'FY-004': cp.venueExternal ? null : {
          amount: 0,
          formula: '全部使用院内教室/报告厅（自有场地 ¥0）',
          params: { external: false, days: 0, unitPrice: 0, deviceFee: 0, compareCount: 3, venueName: '院内教室' }
        },
        'FY-005': {
          amount: (cp.students || 40) * (cp.materialPrice || 140),
          formula: `${cp.students}人 × ¥${cp.materialPrice}/人（教材讲义+文具套装）`,
          params: { persons: cp.students, bookPrice: Math.max(0, (cp.materialPrice || 140) - 30), stationeryPrice: 30 }
        }
      };
      bg.items.forEach(it => {
        if (calcMap[it.code]) {
          it.source = 'auto';
          it.autoAmount = calcMap[it.code].amount;
          it.budget = calcMap[it.code].amount;
          it.formula = calcMap[it.code].formula;
          it.params = calcMap[it.code].params;
          it.editReason = '';
        }
      });
      bg.approvedTotal = bg.items.reduce((s, x) => s + (x.budget || 0), 0);
      bg.auditStatus = bg.approvedTotal >= 100000 ? (bg.auditStatus === '已出具意见' ? '已出具意见' : '待审计') : '无需审计';
      this.save();
      return bg;
    }

    // 制度 5.2 条：禁支红线关键词扫描
    checkBannedExpense(text = '') {
      const banned = ['KTV', 'ktv', '歌舞厅', '娱乐', '旅游', '观光', '景点游玩', '礼品', '纪念品', '酒水', '茅台', '烟酒', '私人会所', '洗衣', 'mini-bar', '罚款', '捐赠', '赞助'];
      const hits = banned.filter(w => String(text).includes(w));
      return { pass: hits.length === 0, hits };
    }

    // 汇总全院所有培训班财务台账（供教务数据管理-财务集中工作台实时使用）
    getAllClassBudgets() {
      const classes = this.data.classes || [];
      return classes.map(cls => {
        const bg = this.getBudget(cls.id);
        const totalBudget = (bg.items || []).reduce((s, it) => s + (it.budget || 0), 0);
        const totalSpent = (bg.items || []).reduce((s, it) => s + (it.spent || 0), 0);
        const rate = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 1000) / 10 : 0;
        const isOver = totalSpent > totalBudget && totalBudget > 0;
        let settleStatus = '执行中';
        if (bg.frozen) settleStatus = '已冻结';
        else if (isOver) settleStatus = '超支预警';
        else if (cls.status === '已结业' && (bg.auditStatus === '已出具意见' || totalBudget < 100000)) settleStatus = '已结案';
        else if (totalBudget >= 100000 && bg.auditStatus === '待审计') settleStatus = '待审计';
        else if (cls.status === '待结班') settleStatus = '待结算';
        else if (cls.status === '筹备') settleStatus = '编制中';
        return { cls, bg, totalBudget, totalSpent, diff: totalBudget - totalSpent, rate, isOver, settleStatus };
      });
    }

    // ====== 用户与三员分立 ======
    getCurrentUser() {
      return this.data.currentUser;
    }

    switchUser(roleName) {
      const roleMap = {
        '院领导': { id: 'U100', name: '李院长', role: '一级管理员', roles: ['一级管理员', '院领导'], avatar: '李', dept: '院务会' },
        '处领导': { id: 'U102', name: '李处长', role: '二级管理员', roles: ['二级管理员', '处领导'], avatar: '李', dept: '教务管理处' },
        '办训人员': { id: 'U101', name: '张三', role: '三级管理员', roles: ['三级管理员', '班次管理员', '组织员'], avatar: '张', dept: '教务管理办' },
        '教研教师': { id: 'T01', name: '欧阳文华', role: '教研教师', roles: ['教研教师', '特聘专家'], avatar: '欧', dept: '中国国际问题研究院' },
        '系统管理员': { id: 'SEC-01', name: '刘系统', role: '系统管理员', roles: ['系统管理员'], avatar: '刘', dept: '信息技术处' },
        '安全保密管理员': { id: 'SEC-02', name: '陈保密', role: '安全保密管理员', roles: ['安全保密管理员'], avatar: '陈', dept: '保密办公室' },
        '安全审计员': { id: 'SEC-03', name: '张审计', role: '安全审计员', roles: ['安全审计员'], avatar: '张', dept: '纪检监督室' }
      };
      if (roleMap[roleName]) {
        this.data.currentUser = Object.assign({}, this.data.currentUser, roleMap[roleName]);
        this.save();
      }
    }

    // 三员互斥校验 (PRD 6.3 专项三)
    verifyThreeMembersMutualExclusion(targetUserId, assignRole) {
      const threeRoles = ['系统管理员', '安全保密管理员', '安全审计员'];
      if (!threeRoles.includes(assignRole)) return { valid: true };

      // 检查该用户是否已有其他两员身份
      const user = this.data.threeUsers.find(u => u.id === targetUserId);
      if (user && user.type !== assignRole && threeRoles.includes(user.type)) {
        return {
          valid: false,
          error: `【等保合规硬拦截】用户 ${user.name} 已经担任「${user.type}」，依据三员分立安全原则，同一自然人绝不能兼任「${assignRole}」！`
        };
      }
      return { valid: true };
    }

    // ====== 班次管理 ======
    getClasses() {
      return this.data.classes;
    }

    getClass(id) {
      return this.data.classes.find(c => c.id === id);
    }

    updateClassHeadTeacher(id, teacherName) {
      const cls = this.getClass(id);
      if (cls) {
        cls.headTeacher = teacherName;
        this.save();
        return true;
      }
      return false;
    }

    updateClassRoom(id, room) {
      const cls = this.getClass(id);
      if (cls) {
        cls.room = room;
        this.save();
        return true;
      }
      return false;
    }

    addClass(newClass) {
      newClass.id = 'B' + (2500 + this.data.classes.length + 1);
      newClass.prog = 0;
      newClass.status = '筹备';
      newClass.archived = false;
      this.data.classes.unshift(newClass);
      // 同时初始化该班次预算台账
      this.data.budgets[newClass.id] = {
        totalLimit: newClass.budgetTotal || 150000,
        approvedTotal: 0,
        spentTotal: 0,
        isLocked: false,
        items: JSON.parse(JSON.stringify(DEFAULT_DATA.budgets['B2503'].items.map(it => ({ ...it, budget: 0, spent: 0 })))),
        bills: []
      };
      this.save();
      return newClass;
    }

    // ====== 拖拽排课与审批状态流转 (PRD 4.3-P04/P05 & 6.4 专项四) ======
    getSchedules(classId) {
      if (classId) return this.data.schedules.filter(s => s.classId === classId);
      return this.data.schedules;
    }

    // 提交排课申请单 (进入“审核中”，预锁定师资和场地资源)
    submitSchedule(scheduleData) {
      const schId = 'SCH-' + String(this.data.schedules.length + 1).padStart(3, '0');
      const apvId = 'APV-2026-' + String(this.data.approvals.length + 1).padStart(3, '0');

      const sch = Object.assign({}, scheduleData, {
        id: schId,
        status: '审核中', // 预锁定
        approvalId: apvId
      });
      this.data.schedules.push(sch);

      // 联动生成审批中心待办 (打通审批)
      const apv = {
        id: apvId,
        type: '排课审批',
        title: `${sch.className} ${sch.date} ${sch.courseName} 排课申请`,
        classId: sch.classId,
        applicant: this.data.currentUser.name + ' (办训人员)',
        submitTime: new Date().toLocaleString(),
        level: '二级审批 (处领导)',
        currentApprover: '处领导',
        status: '待审批',
        amount: null,
        detail: {
          course: sch.courseName,
          teacher: sch.teacherName,
          room: sch.roomName,
          time: `${sch.date} ${sch.timeSlot}`
        },
        logs: [
          { time: new Date().toLocaleString(), user: this.data.currentUser.name, action: '提交排课申请单 (系统已即时预锁定师资与场地资源)' }
        ]
      };
      this.data.approvals.unshift(apv);
      this.save();
      return { schedule: sch, approval: apv };
    }

    // 审批通过 / 驳回 / 作废
    reviewApproval(approvalId, isApprove, remark = '') {
      const apv = this.data.approvals.find(a => a.id === approvalId);
      if (!apv) return false;

      const user = this.data.currentUser;
      const now = new Date().toLocaleString();

      if (isApprove) {
        apv.status = '已通过';
        apv.logs.push({ time: now, user: user.name + ` (${user.role})`, action: `审批通过。${remark}` });

        // 如果是排课审批，将排课从“审核中”转为“已排课” (正式锁定)
        if (apv.type === '排课审批') {
          const sch = this.data.schedules.find(s => s.approvalId === apv.id);
          if (sch) sch.status = '已排课';
        }
        // 如果是预算特批
        if (apv.type === '预算特批') {
          const bg = this.data.budgets[apv.classId];
          if (bg) {
            bg.isLocked = true;
            bg.approvedTotal = apv.amount;
          }
        }
      } else {
        apv.status = '已驳回';
        apv.logs.push({ time: now, user: user.name + ` (${user.role})`, action: `审批驳回：${remark} (已自动释放预锁定资源)` });

        // 释放排课资源
        if (apv.type === '排课审批') {
          const sch = this.data.schedules.find(s => s.approvalId === apv.id);
          if (sch) sch.status = '审批驳回'; // 资源释放
        }
      }
      this.save();
      return true;
    }

    // ====== 专项二：FY-001 ~ FY-009 预算规则校验引擎 (Rule Engine) ======
    checkBudgetRule(code, amount, params = {}) {
      // 规则库核心逻辑
      const rules = {
        'FY-001': {
          name: '师资费',
          desc: '副高及以上≤500元/人天，中级≤300元/人天（异地差旅另计）',
          check: (val, { days = 28, level = '副高', travel = 4500 }) => {
            const limit = (level === '正高' || level === '副高') ? 500 : 300;
            const maxAllowed = limit * days + (travel || 0);
            if (val > maxAllowed) {
              return { pass: false, type: '禁止提交', limit: maxAllowed, suggest: maxAllowed, msg: `师资费超标！按${days}人天上限+${travel}元差旅最高${maxAllowed.toLocaleString()}元，按规定【禁止提交】！` };
            }
            return { pass: true };
          }
        },
        'FY-002': {
          name: '住宿费',
          desc: '单间≤350元/间天，超标需特批',
          check: (val, { days = 1, rooms = 1 }) => {
            const maxStandard = 350 * days * rooms;
            if (val > maxStandard) {
              return { pass: false, type: '需特批', limit: maxStandard, suggest: maxStandard, msg: `住宿费超出标准(≤350元/间天)！超出${val - maxStandard}元。允许提交但【强制路由一级审批(院领导特批)】，必须填写超标说明！` };
            }
            return { pass: true };
          }
        },
        'FY-003': {
          name: '伙食费',
          desc: '≤150元/人天，不得使用高档食材酒水',
          check: (val, { days = 1, persons = 1 }) => {
            const maxAllowed = 150 * days * persons;
            if (val > maxAllowed) {
              return { pass: false, type: '禁止提交', limit: maxAllowed, suggest: maxAllowed, msg: `伙食费超标！人均每日上限150元，${persons}人${days}天上限为${maxAllowed}元。按规定【禁止提交】！` };
            }
            return { pass: true };
          }
        },
        'FY-004': {
          name: '场地费',
          desc: '≤总预算30%，校外场地比价≥3家',
          check: (val, { totalBudget = 100000 }) => {
            const maxAllowed = totalBudget * 0.3;
            if (val > maxAllowed) {
              return { pass: false, type: '需特批', limit: maxAllowed, suggest: Math.floor(maxAllowed), msg: `场地费超出总预算30%上限(最高${maxAllowed}元)！须履行【一级特批程序】并附三家比价材料。` };
            }
            return { pass: true };
          }
        },
        'FY-005': {
          name: '资料费',
          desc: '≤200元/人，鼓励电子化',
          check: (val, { persons = 1 }) => {
            const maxAllowed = 200 * persons;
            if (val > maxAllowed) {
              return { pass: false, type: '禁止提交', limit: maxAllowed, suggest: maxAllowed, msg: `资料费超标！人均上限200元，${persons}人上限为${maxAllowed}元。按规定【禁止提交】！` };
            }
            return { pass: true };
          }
        },
        'FY-006': {
          name: '交通费',
          desc: '市内交通≤100元/人次（大巴接送按实结算）',
          check: (val, { trips = 2, persons = 45, shuttle = 3000 }) => {
            const maxAllowed = 100 * persons + (shuttle || 3000);
            if (val > maxAllowed) {
              return { pass: false, type: '禁止提交', limit: maxAllowed, suggest: maxAllowed, msg: `交通费超标！市内交通每人次最高100元（含大巴上限${maxAllowed.toLocaleString()}元）。按规定【禁止提交】！` };
            }
            return { pass: true };
          }
        },
        'FY-007': {
          name: '其他费用',
          desc: '≤总预算10%（文印、通讯、意外险、医护等）',
          check: (val, { totalBudget = 100000 }) => {
            const maxAllowed = Math.floor(totalBudget * 0.10);
            if (val > maxAllowed) {
              return { pass: false, type: '需特批', limit: maxAllowed, suggest: maxAllowed, msg: `其他费用超出总预算10%上限(最高${maxAllowed.toLocaleString()}元)，须调减或履行特批说明。` };
            }
            return { pass: true };
          }
        },
        'FY-008': {
          name: '公务接待费',
          desc: '≤总预算5%，提供公函与清单',
          check: (val, { totalBudget = 100000 }) => {
            const maxAllowed = totalBudget * 0.05;
            if (val > maxAllowed) {
              return { pass: false, type: '需特批', limit: maxAllowed, suggest: Math.floor(maxAllowed), msg: `公务接待费超上限(≤5%，最高${maxAllowed}元)！超出廉政标准，【需院领导一级特批】。` };
            }
            return { pass: true };
          }
        },
        'FY-009': {
          name: '调研考察费',
          desc: '≤总预算15%，现场教学讲解门票',
          check: (val, { totalBudget = 100000 }) => {
            const maxAllowed = totalBudget * 0.15;
            if (val > maxAllowed) {
              return { pass: false, type: '需特批', limit: maxAllowed, suggest: Math.floor(maxAllowed), msg: `调研考察费超出总预算15%上限(最高${maxAllowed}元)！【需特批】并附教学审批路线。` };
            }
            return { pass: true };
          }
        }
      };

      if (!rules[code]) return { pass: true };
      return rules[code].check(amount, params);
    }

    // 提交班次预算申请 (分级审批: ≤5万处领导, >5万追加院领导)
    submitBudgetPlan(classId, budgetItems, totalAmount, reason = '') {
      const cls = this.getClass(classId);
      const isOver50k = totalAmount > 50000;
      let hasSpecialApproval = false;
      const overLimits = [];

      budgetItems.forEach(item => {
        if (item.ruleResult && !item.ruleResult.pass) {
          if (item.ruleResult.type === '需特批') {
            hasSpecialApproval = true;
            overLimits.push(`${item.name}: ${item.ruleResult.msg}`);
          }
        }
      });

      const needLevel1 = isOver50k || hasSpecialApproval;
      const apvId = 'APV-2026-' + String(this.data.approvals.length + 1).padStart(3, '0');

      const apv = {
        id: apvId,
        type: '预算特批',
        title: `${cls.name} 经费预算审批 (${(totalAmount/10000).toFixed(1)}万元${needLevel1 ? '·含特批/超5万' : ''})`,
        classId: classId,
        applicant: this.data.currentUser.name + ' (带班教务)',
        submitTime: new Date().toLocaleString(),
        level: needLevel1 ? '一级审批 (院领导特批)' : '二级审批 (处领导)',
        currentApprover: needLevel1 ? '院领导' : '处领导',
        status: '待审批',
        amount: totalAmount,
        overLimitItems: overLimits,
        detail: {
          total: totalAmount,
          reason: reason || (needLevel1 ? '预算总额超5万元或包含特批科目，系统自动路由一级特批。' : '合规预算，处级审批生效。')
        },
        logs: [
          { time: new Date().toLocaleString(), user: this.data.currentUser.name, action: `录入预算明细完成，系统规则引擎校验完毕，自动路由至【${needLevel1 ? '院领导一级特批' : '处领导二级审批'}】` }
        ]
      };

      this.data.approvals.unshift(apv);
      if (this.data.budgets[classId]) {
        this.data.budgets[classId].items = budgetItems;
      }
      this.save();
      return apv;
    }

    // ====== 外交与外事干部礼宾顺序配置与双维度排序算法 (Protocol Sorting Algorithm) ======
    // 规则：采用「职级」与「部门」双维度定义礼宾顺序；职级优先级严格大于部门；职级相同时，部门礼宾顺序高的排前
    _defaultProtocolConfig() {
      return {
        ranks: [
          { id: 'R01', name: '正司级', note: '司局级正职 / 大使级' },
          { id: 'R02', name: '副司级', note: '司局级副职 / 公使级' },
          { id: 'R03', name: '正处级', note: '处级正职 / 参赞级' },
          { id: 'R04', name: '副处级', note: '处级副职 / 一等秘书' },
          { id: 'R05', name: '一级主任科员', note: '主任科员 / 二等秘书' },
          { id: 'R06', name: '二级主任科员', note: '副主任科员 / 三等秘书' },
          { id: 'R07', name: '其他', note: '随员及其他参训人员' }
        ],
        depts: [
          { id: 'D01', name: '办公厅', type: '部机关', note: '部机关综合统筹部门' },
          { id: 'D02', name: '***政策规划司', type: '部机关', note: '部机关核心业务司' },
          { id: 'D03', name: '***欧洲司', type: '部机关', note: '部机关地区业务司' },
          { id: 'D04', name: '***领事司', type: '部机关', note: '部机关领事业务司' },
          { id: 'D05', name: '***机关党委', type: '部属单位', note: '机关党建部门' },
          { id: 'D06', name: '中国驻某国大使馆', type: '驻外使领馆', note: '驻外大使馆' },
          { id: 'D07', name: '中国驻某总领馆', type: '驻外使领馆', note: '驻外总领事馆' },
          { id: 'D08', name: '***服务中心', type: '部属单位', note: '部属保障单位' },
          { id: 'D09', name: '某省外事办公室', type: '地方外办', note: '省级外事部门' },
          { id: 'D10', name: '某央企国际合作部', type: '央企外事', note: '央企外事部门' },
          { id: 'D11', name: '某国际组织职员', type: '国际组织', note: '国外/国际组织人员' }
        ]
      };
    }

    getProtocolConfig() {
      if (!this.data.protocolConfig || !Array.isArray(this.data.protocolConfig.ranks) || !Array.isArray(this.data.protocolConfig.depts)) {
        this.data.protocolConfig = this._defaultProtocolConfig();
        this.save();
      }
      return this.data.protocolConfig;
    }

    saveProtocolConfig(cfg) {
      this.data.protocolConfig = {
        ranks: (cfg.ranks || []).map(x => Object.assign({}, x)),
        depts: (cfg.depts || []).map(x => Object.assign({}, x))
      };
      this.save();
      return this.data.protocolConfig;
    }

    resetProtocolConfig() {
      this.data.protocolConfig = this._defaultProtocolConfig();
      this.save();
      return this.data.protocolConfig;
    }

    sortByProtocol(list) {
      const cfg = this.getProtocolConfig();
      const rankIdx = name => {
        const i = cfg.ranks.findIndex(r => r.name === name);
        return i === -1 ? 9999 : i;
      };
      const deptIdx = name => {
        const i = cfg.depts.findIndex(d => d.name === name);
        return i === -1 ? 9999 : i;
      };
      return [...(list || [])].sort((a, b) => {
        const ra = rankIdx(a.rank), rb = rankIdx(b.rank);
        if (ra !== rb) return ra - rb;
        const da = deptIdx(a.dept), db = deptIdx(b.dept);
        if (da !== db) return da - db;
        return String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN');
      });
    }

    getStudentsSortedByProtocol() {
      return this.sortByProtocol(this.data.students);
    }

    // 座位排布算法：职级从高到低，位置“从前到后、从中间到两侧”
    generateSeatLayout(rows = 5, cols = 8) {
      const sorted = this.getStudentsSortedByProtocol();
      const grid = Array.from({ length: rows }, () => Array(cols).fill(null));
      const centerCol = Math.floor(cols / 2); // 中间列
      let stuIdx = 0;

      for (let r = 0; r < rows; r++) {
        // 每行从中间向两侧摆放：先中间，再中偏右，再中偏左...
        const rowPositions = [];
        rowPositions.push(centerCol);
        for (let offset = 1; offset <= centerCol; offset++) {
          if (centerCol - offset >= 0) rowPositions.push(centerCol - offset);
          if (centerCol + offset < cols) rowPositions.push(centerCol + offset);
        }

        for (let colPos of rowPositions) {
          if (stuIdx < sorted.length) {
            grid[r][colPos] = sorted[stuIdx++];
          }
        }
      }
      return grid;
    }

    // 档案归档完整性硬校验 (PRD 4.13)
    validateClassArchiving(classId) {
      const cls = this.getClass(classId);
      if (!cls) return { pass: false, error: '班次不存在' };

      const errors = [];
      const schedules = this.getSchedules(classId);
      const budget = this.data.budgets[classId];

      if (schedules.length === 0) {
        errors.push('课表记录缺失：未找到已执行的排课日程');
      }
      if (!budget || !budget.isLocked) {
        errors.push('预算决算缺失：该班次经费未完成审批锁定或结算');
      }
      if (cls.prog < 100 && cls.status !== '已结业' && cls.status !== '待结班') {
        errors.push(`教学周期未完结：当前进度 ${cls.prog}%，班次状态为「${cls.status}」`);
      }

      return {
        pass: errors.length === 0,
        errors: errors,
        checkItems: [
          { name: '班次学员花名册 (含干部职级与学籍)', pass: true },
          { name: '全周期教学课表与授课师资考勤', pass: schedules.length > 0 },
          { name: '学员结业考核成绩与电子证书归档', pass: true },
          { name: '多维度教学评估报告与教员授课档案', pass: true },
          { name: '财务预算执行三对照表与报销发票清单', pass: budget && budget.isLocked },
          { name: '训后岗位成效回访登记表', pass: true }
        ]
      };
    }

    // ====== 等保二级安全策略与 20 秒离线 OTP 动态令牌引擎 ======
    _defaultSecurityPolicy() {
      return {
        minLen: 10,
        reqUpper: true,
        reqLower: true,
        reqDigit: true,
        reqSpecial: true,
        forbidWeak: true,
        expireDays: 90,
        historyCount: 5,
        forceFirstChange: true,
        maxFailCount: 5,
        lockMinutes: 30,
        sessionTimeout: 30,
        singleSession: true,
        otpEnabled: true,
        otpScope: 'all', // 'all' | 'privileged' | 'optional'
        otpPeriod: 60,
        otpUnboundMode: 'guide', // 'guide' | 'block'
        updatedAt: '2026-10-15 09:30:00',
        updatedBy: '陈保密 (安全保密管理员)'
      };
    }

    getSecurityPolicy() {
      if (!this.data.securityPolicy) {
        this.data.securityPolicy = this._defaultSecurityPolicy();
        this.save();
      } else if (this.data.securityPolicy.otpPeriod === 20) {
        // 自动平滑迁移旧版 20s 缓存至 60s
        this.data.securityPolicy.otpPeriod = 60;
        this.save();
      }
      return Object.assign(this._defaultSecurityPolicy(), this.data.securityPolicy);
    }

    saveSecurityPolicy(patch) {
      const cur = this.getSecurityPolicy();
      const u = this.getCurrentUser();
      this.data.securityPolicy = Object.assign({}, cur, patch, {
        updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }),
        updatedBy: (u ? `${u.name} (${u.role})` : '系统管理员')
      });
      this.save();
      return this.data.securityPolicy;
    }

    resetSecurityPolicy() {
      this.data.securityPolicy = this._defaultSecurityPolicy();
      this.save();
      return this.data.securityPolicy;
    }

    getAccountMetaByRole(roleName) {
      const map = {
        '办训人员': { id: 'U101', account: 'admin_train', name: '张三', role: '三级管理员', dept: '教务管理办' },
        '处领导': { id: 'U102', account: 'admin_dept', name: '李处长', role: '二级管理员', dept: '教务管理处' },
        '院领导': { id: 'U100', account: 'admin_dean', name: '李院长', role: '一级管理员', dept: '院务会' },
        '教研教师': { id: 'T01', account: 'teacher_ou', name: '欧阳文华', role: '教研教师', dept: '中国国际问题研究院' },
        '系统管理员': { id: 'SEC-01', account: 'admin_sys', name: '刘系统', role: '系统管理员', dept: '信息技术处' },
        '安全保密管理员': { id: 'SEC-02', account: 'admin_sec', name: '陈保密', role: '安全保密管理员', dept: '保密办公室' },
        '安全审计员': { id: 'SEC-03', account: 'admin_aud', name: '张审计', role: '安全审计员', dept: '纪检监督室' }
      };
      return map[roleName] || map['办训人员'];
    }

    getAccountMetaById(userId) {
      const all = [
        { id: 'U101', account: 'admin_train', name: '张三', role: '三级管理员', dept: '教务管理办' },
        { id: 'U102', account: 'admin_dept', name: '李处长', role: '二级管理员', dept: '教务管理处' },
        { id: 'U100', account: 'admin_dean', name: '李院长', role: '一级管理员', dept: '院务会' },
        { id: 'T01', account: 'teacher_ou', name: '欧阳文华', role: '教研教师', dept: '中国国际问题研究院' },
        { id: 'SEC-01', account: 'admin_sys', name: '刘系统', role: '系统管理员', dept: '信息技术处' },
        { id: 'SEC-02', account: 'admin_sec', name: '陈保密', role: '安全保密管理员', dept: '保密办公室' },
        { id: 'SEC-03', account: 'admin_aud', name: '张审计', role: '安全审计员', dept: '纪检监督室' }
      ];
      return all.find(a => a.id === userId) || all[0];
    }

    _defaultUserSecurityMap() {
      return {
        'U101': {
          otpBound: true,
          otpSecret: 'JBSWY3DPEHPK3PXP',
          otpBoundAt: '2026-10-12 14:22:10',
          otpDevice: '国产涉密内网令牌 APP (离线版)',
          pwdUpdatedAt: '2026-10-01 09:00:00',
          lastLoginAt: '2026-11-30 09:15:24',
          lastLoginIp: '10.168.5.42 (五层教务内网段)',
          loginLogs: [
            { time: '2026-11-30 09:15:24', ip: '10.168.5.42', method: '账号密码 + 6位OTP动态令牌', result: '成功' },
            { time: '2026-11-29 14:08:11', ip: '10.168.5.42', method: '账号密码 + 6位OTP动态令牌', result: '成功' },
            { time: '2026-11-28 08:52:03', ip: '10.168.5.42', method: '账号密码 + 6位OTP动态令牌', result: '成功' }
          ]
        },
        'SEC-01': {
          otpBound: true,
          otpSecret: 'MFRGGZDFMZTWQ2LK',
          otpBoundAt: '2026-10-08 10:12:00',
          otpDevice: '国产涉密内网令牌 APP (离线版)',
          pwdUpdatedAt: '2026-10-05 11:00:00',
          lastLoginAt: '2026-11-29 16:40:12',
          lastLoginIp: '10.168.1.15 (机房管理终端)',
          loginLogs: [
            { time: '2026-11-29 16:40:12', ip: '10.168.1.15', method: '账号密码 + 6位OTP动态令牌', result: '成功' }
          ]
        }
      };
    }

    getUserSecurity(userId) {
      if (!this.data.userSecurity) {
        this.data.userSecurity = this._defaultUserSecurityMap();
        this.save();
      }
      const uid = userId || (this.data.currentUser && this.data.currentUser.id) || 'U101';
      if (!this.data.userSecurity[uid]) {
        this.data.userSecurity[uid] = {
          otpBound: false,
          otpSecret: '',
          otpBoundAt: '',
          otpDevice: '',
          pwdUpdatedAt: '2026-09-20 10:00:00',
          lastLoginAt: '2026-11-29 10:12:00',
          lastLoginIp: '10.168.5.68 (办公内网终端)',
          loginLogs: [
            { time: '2026-11-29 10:12:00', ip: '10.168.5.68', method: '账号密码 + 图形验证码', result: '成功' }
          ]
        };
        this.save();
      }
      return this.data.userSecurity[uid];
    }

    saveUserSecurity(userId, patch) {
      const uid = userId || (this.data.currentUser && this.data.currentUser.id) || 'U101';
      const cur = this.getUserSecurity(uid);
      this.data.userSecurity[uid] = Object.assign({}, cur, patch);
      this.save();
      return this.data.userSecurity[uid];
    }

    appendLoginLog(userId, method, result) {
      const uid = userId || (this.data.currentUser && this.data.currentUser.id) || 'U101';
      const sec = this.getUserSecurity(uid);
      const now = new Date().toLocaleString('zh-CN', { hour12: false });
      sec.loginLogs = sec.loginLogs || [];
      sec.loginLogs.unshift({ time: now, ip: '10.168.5.42', method, result });
      if (sec.loginLogs.length > 20) sec.loginLogs.length = 20;
      if (result === '成功') sec.lastLoginAt = now;
      this.save();
    }

    isOtpRequiredForRole(roleName) {
      const pol = this.getSecurityPolicy();
      if (!pol.otpEnabled) return false;
      if (pol.otpScope === 'all') return true;
      if (pol.otpScope === 'privileged') {
        const priv = ['院领导', '处领导', '一级管理员', '二级管理员', '系统管理员', '安全保密管理员', '安全审计员'];
        return priv.includes(roleName);
      }
      // optional: only require if user already bound OTP
      const meta = this.getAccountMetaByRole(roleName);
      const sec = this.getUserSecurity(meta.id);
      return !!(sec && sec.otpBound);
    }

    validatePasswordByPolicy(pwd, username = '') {
      const pol = this.getSecurityPolicy();
      const s = String(pwd || '');
      const checks = [
        { key: 'len', label: `密码长度不少于 ${pol.minLen} 位`, pass: s.length >= pol.minLen }
      ];
      if (pol.reqUpper) checks.push({ key: 'upper', label: '包含至少 1 个大写字母 (A-Z)', pass: /[A-Z]/.test(s) });
      if (pol.reqLower) checks.push({ key: 'lower', label: '包含至少 1 个小写字母 (a-z)', pass: /[a-z]/.test(s) });
      if (pol.reqDigit) checks.push({ key: 'digit', label: '包含至少 1 个数字 (0-9)', pass: /[0-9]/.test(s) });
      if (pol.reqSpecial) checks.push({ key: 'special', label: '包含至少 1 个特殊字符 (!@#$%^&*等)', pass: /[^A-Za-z0-9]/.test(s) });
      if (pol.forbidWeak) {
        const low = s.toLowerCase();
        const weakList = ['123456', 'password', 'qwerty', 'admin123', '888888'];
        const hasWeak = weakList.some(w => low.includes(w)) || (username && username.length >= 3 && low.includes(username.toLowerCase()));
        checks.push({ key: 'weak', label: '不含常见弱口令及本人登录账号', pass: s.length > 0 && !hasWeak });
      }
      return { pass: checks.every(c => c.pass), checks };
    }

    generateBase32Secret(len = 16) {
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
      let out = '';
      for (let i = 0; i < len; i++) {
        out += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
      return out;
    }

    // 纯 JS 同步 RFC 6238 TOTP (HMAC-SHA1，支持 20 秒刷新周期，零外网依赖)
    _base32ToBytes(b32) {
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
      const clean = String(b32 || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
      let bits = 0, val = 0;
      const out = [];
      for (let i = 0; i < clean.length; i++) {
        const idx = alphabet.indexOf(clean[i]);
        if (idx < 0) continue;
        val = (val << 5) | idx;
        bits += 5;
        if (bits >= 8) {
          out.push((val >>> (bits - 8)) & 0xff);
          bits -= 8;
        }
      }
      return out;
    }

    _sha1(bytes) {
      const msg = bytes.slice();
      const bitLen = msg.length * 8;
      msg.push(0x80);
      while ((msg.length % 64) !== 56) msg.push(0);
      for (let i = 7; i >= 0; i--) {
        msg.push(i < 4 ? ((bitLen >>> (i * 8)) & 0xff) : 0);
      }
      let h0 = 0x67452301, h1 = 0xEFCDAB89, h2 = 0x98BADCFE, h3 = 0x10325476, h4 = 0xC3D2E1F0;
      const w = new Array(80);
      for (let i = 0; i < msg.length; i += 64) {
        for (let j = 0; j < 16; j++) {
          w[j] = ((msg[i + j * 4] << 24) | (msg[i + j * 4 + 1] << 16) | (msg[i + j * 4 + 2] << 8) | msg[i + j * 4 + 3]) >>> 0;
        }
        for (let j = 16; j < 80; j++) {
          const n = w[j - 3] ^ w[j - 8] ^ w[j - 14] ^ w[j - 16];
          w[j] = ((n << 1) | (n >>> 31)) >>> 0;
        }
        let a = h0, b = h1, c = h2, d = h3, e = h4;
        for (let j = 0; j < 80; j++) {
          let f, k;
          if (j < 20) { f = (b & c) | ((~b) & d); k = 0x5A827999; }
          else if (j < 40) { f = b ^ c ^ d; k = 0x6ED9EBA1; }
          else if (j < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8F1BBCDC; }
          else { f = b ^ c ^ d; k = 0xCA62C1D6; }
          const temp = ((((a << 5) | (a >>> 27)) >>> 0) + f + e + k + w[j]) >>> 0;
          e = d; d = c; c = ((b << 30) | (b >>> 2)) >>> 0; b = a; a = temp;
        }
        h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0;
      }
      const out = [];
      [h0, h1, h2, h3, h4].forEach(h => {
        out.push((h >>> 24) & 0xff, (h >>> 16) & 0xff, (h >>> 8) & 0xff, h & 0xff);
      });
      return out;
    }

    _hmacSha1(keyBytes, msgBytes) {
      let key = keyBytes.slice();
      if (key.length > 64) key = this._sha1(key);
      while (key.length < 64) key.push(0);
      const oPad = key.map(b => b ^ 0x5c);
      const iPad = key.map(b => b ^ 0x36);
      return this._sha1(oPad.concat(this._sha1(iPad.concat(msgBytes))));
    }

    generateTotp(secret, period = 60, timeMs = Date.now()) {
      const key = this._base32ToBytes(secret);
      const counter = Math.floor(timeMs / 1000 / period);
      const msg = [0, 0, 0, 0, (counter >>> 24) & 0xff, (counter >>> 16) & 0xff, (counter >>> 8) & 0xff, counter & 0xff];
      const hmac = this._hmacSha1(key, msg);
      const offset = hmac[19] & 0x0f;
      const bin = ((hmac[offset] & 0x7f) << 24) | ((hmac[offset + 1] & 0xff) << 16) | ((hmac[offset + 2] & 0xff) << 8) | (hmac[offset + 3] & 0xff);
      return String(bin % 1000000).padStart(6, '0');
    }

    verifyTotp(secret, inputCode, period = 60, windowSteps = 1) {
      const code = String(inputCode || '').replace(/\s+/g, '');
      if (!/^\d{6}$/.test(code) || !secret) return false;
      const now = Date.now();
      for (let w = -windowSteps; w <= windowSteps; w++) {
        if (this.generateTotp(secret, period, now + w * period * 1000) === code) return true;
      }
      return false;
    }

    buildOtpPayload(meta, secret, period = 60) {
      return `otpauth://totp/${encodeURIComponent('学院教培系统:' + meta.account)}?secret=${secret}&issuer=${encodeURIComponent('干部学院教培系统')}&name=${encodeURIComponent(meta.name)}&dept=${encodeURIComponent(meta.dept)}&role=${encodeURIComponent(meta.role)}&uid=${encodeURIComponent(meta.id)}&period=${period}&digits=6`;
    }

    renderQrSvg(payload, size = 188) {
      const n = 25;
      const grid = Array.from({ length: n }, () => Array(n).fill(0));
      const drawFinder = (r0, c0) => {
        for (let r = 0; r < 7; r++) {
          for (let c = 0; c < 7; c++) {
            const border = r === 0 || r === 6 || c === 0 || c === 6;
            const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            grid[r0 + r][c0 + c] = (border || inner) ? 1 : 0;
          }
        }
      };
      drawFinder(0, 0);
      drawFinder(0, n - 7);
      drawFinder(n - 7, 0);
      // Alignment pattern at (16,16)
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          grid[16 + r][16 + c] = (r === 0 || r === 4 || c === 0 || c === 4 || (r === 2 && c === 2)) ? 1 : 0;
        }
      }
      // Timing patterns
      for (let i = 8; i < n - 8; i++) {
        grid[6][i] = i % 2 === 0 ? 1 : 0;
        grid[i][6] = i % 2 === 0 ? 1 : 0;
      }
      // Deterministic hash seed from payload
      let seed = 2166136261;
      for (let i = 0; i < payload.length; i++) {
        seed ^= payload.charCodeAt(i);
        seed = Math.imul(seed, 16777619) >>> 0;
      }
      const inReserved = (r, c) =>
        (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8) ||
        (r >= 16 && r <= 20 && c >= 16 && c <= 20) || r === 6 || c === 6;
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (inReserved(r, c)) continue;
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          grid[r][c] = (seed >>> 24) > 120 ? 1 : 0;
        }
      }
      const cell = size / (n + 4);
      let rects = `<rect width="${size}" height="${size}" fill="#ffffff" rx="8"/>`;
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (grid[r][c]) {
            rects += `<rect x="${((c + 2) * cell).toFixed(2)}" y="${((r + 2) * cell).toFixed(2)}" width="${(cell + 0.15).toFixed(2)}" height="${(cell + 0.15).toFixed(2)}" fill="#0f172a"/>`;
          }
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${rects}</svg>`;
    }
  }

  global.TREA_STORE = new TreaStore();
})(window);
