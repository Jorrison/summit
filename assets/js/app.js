/* 峰会站点前端公共脚本：中英切换、接口请求、页头与提示 */
(function () {
  const DICT = {
    zh: {
      'brand.cn': '首届香港青年学者峰会',
      'brand.en': 'Inaugural Hong Kong Young Scholars Summit',

      'nav.about': '定位',
      'nav.tracks': '分论坛',
      'nav.types': '投稿',
      'nav.timeline': '时程',
      'nav.publication': '出版',
      'nav.committee': '组织',
      'nav.fees': '注册费',
      'nav.login': '登录 / 注册',
      'nav.dashboard': '我的投稿',
      'nav.review': '审稿台',
      'nav.admin': '管理后台',
      'nav.logout': '退出',
      'nav.submit': '立即投稿',

      'hero.badge': '2027 年 3 月 · 香港',
      'hero.title': '首届香港青年学者峰会',
      'hero.subtitle': 'The Inaugural Hong Kong Young Scholars Summit',
      'hero.theme': '智能系统与可持续未来——青年学者的跨学科视角',
      'hero.themeAlt': 'Intelligent Systems and Sustainable Futures: Interdisciplinary Perspectives from Young Scholars',
      'hero.lead': '面向在港及海内外青年研究者，提供低门槛、可被引用的英文报告机会，并为联合主办出版社的两本期刊组织符合出版伦理的特刊稿源。',
      'hero.ctaPrimary': '立即投稿',
      'hero.ctaSecondary': '下载投稿模板',
      'hero.tips': '投稿须知',
      'hero.tipsBody': '本次峰会投审稿系统由 <strong>Microsoft</strong> 提供。请先点击右侧「下载投稿模板」，按格式粗略修改（不必过于工整，后期排版部会进一步排版），再点击左侧「立即投稿」按钮注册账号，进入投稿页面后点击左上角「+Create New Submission」，并选择：<br><br><strong>1、主会场「HKYS2027」</strong><br><br><strong>2、分论坛一 Engineering and Technology Solutions for Sustainable Development</strong>（面向自然科学学科，包括但不限于理、工、农、医等）<br><br><strong>3、分论坛二 Society, Market and Governance in the Age of AI</strong>（面向社会科学学科，包括但不限于人文、商、法等等）',
      'hero.meta.date.label': '时间',
      'hero.meta.date.value': '2027 年 3 月 20 日',
      'hero.meta.venue.label': '地点',
      'hero.meta.venue.value': '香港城市大学 李达三叶耀珍学术楼 LI3505',
      'hero.meta.lang.label': '工作语言',
      'hero.meta.lang.value': '中英双语，英文为准',
      'hero.meta.review.label': '评审方式',
      'hero.meta.review.value': '双盲评审',

      'slide.1.badge': '2027 年 3 月 · 香港',
      'slide.1.l1': '首届香港青年学者峰会',
      'slide.1.l2': 'The Inaugural Hong Kong Young Scholars Summit',
      'slide.1.sub': '智能系统与可持续未来——青年学者的跨学科视角',
      'slide.2.badge': '两个分论坛 · 一个主会场',
      'slide.2.l1': '1 个主会场，2 个分论坛',
      'slide.2.l2': 'Engineering for Sustainability · AI, Society and Governance',
      'slide.2.sub': '分论坛 A 面向可持续发展的工程与技术方案，分论坛 B 关注人工智能时代的社会、市场与治理，每篇稿件分派两位审稿人。',
      'slide.3.badge': '征稿开放',
      'slide.3.l1': '现在提交你的论文',
      'slide.3.l2': 'Submit your paper by January 2027',
      'slide.3.sub': '上传 Word 格式稿件，全程双盲评审；录用后进入分论坛报告，并可转入《商业人工智能学报》特刊流程。',

      'slide.4.badge': '区域视野',
      'slide.4.l1': '从香港出发，连接湾区与全国',
      'slide.4.l2': 'A regional network of young researchers',
      'slide.5.badge': '跨城联动',
      'slide.5.l1': '让不同城市的研究彼此看见',
      'slide.5.l2': 'From campus labs to policy rooms',
      'slide.6.badge': '校园现场',
      'slide.6.l1': '把讨论放回真实的校园',
      'slide.6.l2': 'The University of Hong Kong',
      'slide.7.badge': '双盲评审',
      'slide.7.l1': '认真对待每一份在研成果',
      'slide.7.l2': 'Two reviewers, written comments, clear decisions',
      'slide.8.badge': '2027 年 3 月',
      'slide.8.l1': '香港见',
      'slide.8.l2': 'See you in Hong Kong',

      'video.num': '峰会短片',
      'video.title': '一场为青年学者而设的工作坊型峰会',
      'video.lead': '峰会不追求规模，而追求让每一份在研成果被认真对待：会前双盲评审、会中充分讨论、会后对接特刊。',
      'video.pending': '峰会短片正在剪辑，上线后替换此处',
      'video.p1.t': '双盲评审',
      'video.p1.d': '每篇两位审稿人，意见回到作者后台。',
      'video.p2.t': '充分讨论',
      'video.p2.d': '每个报告留足问答，主会场先行。',
      'video.p3.t': '成果出口',
      'video.p3.d': '录用论文转入期刊特刊流程。',

      'about.num': '01 · 定位',
      'about.title': '一个工作坊型的跨学科学术峰会',
      'about.lead': '本届定位为「跨学科青年学者工作坊型峰会」，而非大型产业峰会或高规格政策论坛。核心功能有三。',
      'about.c1.t': '可被引用的报告机会',
      'about.c1.d': '为在港及海内外青年研究者提供低门槛、可被引用的英文报告机会，让尚在形成中的研究获得公开陈述与同行反馈。',
      'about.c2.t': '合规的特刊稿源',
      'about.c2.d': '为联合主办出版社的两本期刊组织符合出版伦理的特刊稿源，投稿、审稿与排期全程留痕。',
      'about.c3.t': '按年稳定开展的峰会',
      'about.c3.d': '在香港地区乃至大湾区形成青年学者群体之间的影响力。',

      'tracks.num': '02 · 分论坛',
      'tracks.title': '1 个主会场，2 个分论坛',
      'tracks.lead': '峰会围绕「可持续产业转型」与「人工智能」两条主线设置两个分论坛，并在分论坛之前安排主会场公开展示。',
      'tracks.a.tag': '分论坛一',
      'tracks.a.title': 'Engineering and Technology Solutions for Sustainable Development',
      'tracks.a.cn': '面向可持续发展的工程与技术方案',
      'tracks.a.scope': '绿色技术、能源与环境工程、工业智能、算法与系统、健康工程等。',
      'tracks.a.journal': '对接《商业人工智能学报》与《Chinese Journal of Science and Engineering》。',
      'tracks.b.tag': '分论坛二',
      'tracks.b.title': 'Society, Markets and Governance in the Age of AI',
      'tracks.b.cn': '人工智能时代下的社会、市场与治理',
      'tracks.b.scope': '管理、经济、教育、传播、公共治理、消费者与组织行为等。',
      'tracks.b.journal': '对接《商业人工智能学报》与《当代社会科学洞察》。',
      'tracks.main.tag': '主会场',
      'tracks.main.title': 'PPt 展示与研究成果报告',
      'tracks.main.desc': '对于更为自信的作者，推荐在分论坛之前的主会场公开报告与展示，预计接收 3–5 篇。主会场展示自动获得峰会最佳论文奖候选资格。',

      'types.num': '03 · 投稿',
      'types.title': '投稿类型与奖项',
      'types.lead': '两类稿件均接收：未发表论文，与已发表论文的再报告。同一份稿件只需提交一次。',
      'types.c1.t': '未发表论文',
      'types.c1.d': '完整论文或在研成果，安排 15–20 分钟报告与问答；在研成果可先提交扩展摘要。',
      'types.c2.t': '已发表论文再报告',
      'types.c2.d': '已发表论文的再报告，仅进入议程，不列入正式投稿与评奖。',
      'types.c3.t': '再报告',
      'types.c3.d': '已发表论文的再报告，仅进入议程，不列入正式投稿与评奖。',
      'types.awards.t': '奖项',
      'types.awards.d': '设青年学者最佳论文奖 4 名（分论坛一、分论坛二各 2 名，可视情况增减），颁发电子版与纸质奖状，不设奖金；主会场展示自动获得峰会最佳论文奖。',
      'types.note': '投稿统一通过 Microsoft CMT 在线提交 Word 格式稿件。作者信息与稿件正文分开填写，以支持双盲评审；提交前请先用 Microsoft、Google 或 ORCID 账号登录 CMT。',

      'timeline.num': '04 · 时程',
      'timeline.title': '拟定时程',
      'timeline.lead': '征稿于 2026 年 12 月启动，滚动审稿、分批录用：先投先审，2027 年 3 月 10 日截止，3 月 20 日召开。',
      'timeline.d1': '2026 年 12 月',
      'timeline.t1': '第一轮征稿启动',
      'timeline.x1': '开放 CMT 投稿，发布征稿通知与模板，先投先审。',
      'timeline.d2': '2027 年 1 月',
      'timeline.t2': '第一轮评审 · 首批录用',
      'timeline.x2': '第一批稿件送双盲评审，1 月下旬发出首批录用通知。',
      'timeline.d3': '2027 年 2 月',
      'timeline.t3': '第二轮评审 · 第二批录用',
      'timeline.x3': '第二批稿件评审并录用，未录用稿件可按意见修改后继续投下一轮。',
      'timeline.d4': '2027 年 3 月 10 日',
      'timeline.t4': '投稿截止 · 末轮审稿',
      'timeline.x4': '3 月 10 日 23:59（香港时间）关闭投稿，3 月 15 日前完成末轮录用通知。',
      'timeline.d5': '2027 年 3 月 20 日',
      'timeline.t5': '峰会召开',
      'timeline.x5': '主会场与分论坛，会后推进特刊排期。',
      'timeline.countdown': '天后开幕',

      'pub.num': '05 · 出版',
      'pub.title': '成果出口',
      'pub.lead': '本届峰会录用的论文统一转入《商业人工智能学报》出版。',
      'pub.j1': '《Chinese Journal of Science and Engineering》',
      'pub.tag.indexed': '维普收录',
      'pub.j1.issn': 'Print ISSN 3107-0841 · Online ISSN 3106-4132',
      'pub.j1.d': '维普收录双 ISSN 期刊，接收分论坛 A 相关方向稿件。',
      'pub.j2': '《当代社会科学洞察》',
      'pub.j2.issn': 'Print ISSN 3107-0827 · Online ISSN 3105-6407',
      'pub.j2.d': '维普收录双 ISSN 期刊，接收分论坛 B 相关方向稿件。',
      'pub.j3': '《商业人工智能学报》',
      'pub.j3.sub': '本届峰会重点推出',
      'pub.j3.d': '本次会议论文将会转入本刊出版。',
      'pub.partner': '以下两本为本次峰会合作维普期刊，可直接联系 zeyu-editor@apaph.com 投稿，享有版面费优惠。',
      'pub.tpl': '下载投稿模板',
      'pub.note': '会议再报告允许；进入特刊的稿件须未在其他期刊发表，并遵循双盲与出版伦理要求。',

      'com.num': '06 · 组织',
      'com.title': '组织架构',
      'com.lead': '峰会由观复资本（香港）主办，联合主办与支持单位持续对接中，仅列已回函单位。',
      'com.g1': '主办',
      'com.host': '观复资本（香港）控股有限公司',
      'com.g2': '联合主办',
      'com.co1': '香港城市大学中国学生学者联谊会（CSSA）',
      'com.co2': '香港亚太学术出版社',
      'com.co3': '当代数智治理智库',
      'com.g3': '支持单位',
      'com.sup1': '字节跳动 TRAE',
      'com.sup2': '知乎',
      'com.sup3': '微软 CMT',
      'com.logos': '支持与合作单位',
      'com.g4': '主席',
      'com.r4': '峰会主席',
      'com.r5': '分论坛主席',
      'com.tbd': '敬请期待',

      'fees.num': '07 · 注册费',
      'fees.title': '注册费原则',
      'fees.lead': '投稿作者录用后免注册费，仅需缴纳所录用论文的版面费；观众按 50 元人民币／人缴纳注册费。',
      'fees.free': '¥0',
      'fees.freeLabel': '注册费',
      'fees.authorTag': '投稿作者',
      'fees.authorDesc': '录用后无需缴纳注册费，但须按录用通知缴纳《商业人工智能学报》版面费。',
      'fees.attendeeTag': '观众',
      'fees.attendeeNum': '¥50',
      'fees.attendeeUnit': '人民币／人',
      'fees.attendeeDesc': '不含餐叙、交通与住宿；可在会前按通知渠道缴纳，也可现场注册缴费。',
      'fees.f1': '学生报告人',
      'fees.f2': '非学生报告人',
      'fees.f3': '听众',
      'fees.tbd': '待定',
      'fees.d1': '海报与口头报告同价，避免价格信号影响接收决定。',
      'fees.d2': '会议服务费，不含期刊版面费。',
      'fees.d3': '顾问、审稿人与志愿者免注册费。',
      'fees.note': '退款政策：录用后 7 日内可退 80%，会前 3 日不退。参会费不包含版面费；特刊如收费，将在邀请函中单独披露。',
      'fees.pay': '版面费缴纳：录用通知发出后 7 日内，转账至主办方指定的大陆对公账户，户名、账号与开户行随录用通知一并提供。转账请在附言注明稿件编号，并将汇款回单发送至 zeyu-editor@apaph.com，我们将在 3 个工作日内回复确认。',

      'eth.num': '08 · 伦理',
      'eth.title': '出版伦理',
      'eth.lead': '以下条款对全体作者与审稿人同时生效。',
      'eth.l1': '稿件须为原创且未一稿多投；允许会议再报告，但特刊稿须未在其他期刊发表。',
      'eth.l2': '涉及人类受试者的研究，作者须自行确保已获得所属机构伦理批准；峰会秘书处不代做 IRB，投稿表中设有确认项。',
      'eth.l3': '评审采用双盲流程，审稿人不得向第三方披露稿件内容，亦不得使用未公开的稿件材料。',
      'eth.l4': '利益冲突须主动申报，涉及同一机构、合作者或亲属关系的稿件应回避评审。',

      'cta.title': '现在提交你的论文',
      'cta.desc': '注册作者账号后即可在线提交 Word 格式稿件，并在后台随时查看初审、复审与录用进度。',
      'cta.btn': '开始投稿',
      'cta.btn2': '查看投稿模板',

      'footer.about': '首届香港青年学者峰会由观复资本（香港）主办，香港城市大学 CSSA 与香港亚太学术出版社联合主办，定位为跨学科青年学者工作坊型峰会。',
      'footer.links': '快速导航',
      'footer.contact': '联络',
      'footer.contactLine': '峰会秘书处：zeyu-editor@apaph.com',
      'footer.rights': '© 2027 首届香港青年学者峰会',
      'footer.note': '本站为峰会官方投稿与评审系统。',

      'auth.loginTitle': '登录',
      'auth.registerTitle': '注册',
      'auth.email': '邮箱',
      'auth.password': '密码',
      'auth.password2': '确认密码',
      'auth.name': '姓名',
      'auth.affiliation': '单位 / 学校',
      'auth.login': '登录',
      'auth.register': '创建账号',
      'auth.toRegister': '还没有账号？注册',
      'auth.toLogin': '已有账号？登录',
      'auth.asideTitle': '以学术的方式，让青年研究被看见。',
      'auth.asideText': '注册后可提交稿件、查看审稿进度；审稿人与管理员由秘书处开通权限。',
      'auth.asideQuote': '「为在港及海内外青年研究者提供低门槛、可被引用的英文报告机会。」',
      'auth.demo': '演示账号',
      'auth.needLogin': '请先登录后再继续',

      'dash.title': '我的投稿',
      'dash.sub': '查看稿件状态、审稿意见与下载回执',
      'dash.new': '新建投稿',
      'dash.empty': '你还没有投稿',
      'dash.emptyHint': '点击「新建投稿」，按模板准备 Word 稿件后上传。',
      'dash.count': '共 {n} 份稿件',
      'dash.reviewCount': '{n} 份审稿意见',
      'dash.detail': '查看详情',
      'dash.journal': '愿投《商业人工智能学报》',
      'dash.file': '下载稿件',
      'dash.noFile': '未上传文件',
      'dash.timeline': '进度',
      'dash.reviews': '审稿意见',
      'dash.noReviews': '暂无返回的审稿意见。',
      'dash.recommendation': '评审结论',
      'dash.decision': '处理意见',
      'dash.submittedAt': '提交时间',
      'dash.code': '稿件编号',
      'dash.track': '分论坛',
      'dash.type': '投稿类型',
      'dash.authors': '作者',
      'dash.contact': '通讯作者',
      'dash.keywords': '关键词',
      'dash.abstract': '摘要',
      'dash.ethics': '伦理确认',
      'dash.ethicsYes': '已确认原创与伦理声明',

      'sub.title': '在线投稿',
      'sub.sub': '请先下载模板，按格式准备 Word 稿件后上传',
      'sub.template': '下载 Word 投稿模板',
      'sub.s1': '稿件信息',
      'sub.s1d': '分论坛与稿件类型将决定后续评审分组与对接期刊。',
      'sub.track': '投稿分论坛',
      'sub.paperType': '投稿类型',
      'sub.paperTitle': '稿件题目',
      'sub.abstract': '摘要',
      'sub.abstractHint': '150–300 英文词，或 400–600 中文字；至少 100 字符。',
      'sub.keywords': '关键词',
      'sub.keywordsHint': '以分号或逗号分隔，3–6 个。',
      'sub.s2': '作者信息',
      'sub.s2d': '请填写全部作者，并勾选一位通讯作者。作者信息仅用于会务联络，不进入送审文件。',
      'sub.authorName': '姓名',
      'sub.authorAffiliation': '单位',
      'sub.authorEmail': '邮箱',
      'sub.corresponding': '通讯作者',
      'sub.addAuthor': '添加作者',
      'sub.remove': '移除',
      'sub.s3': '期刊意愿',
      'sub.journal': '愿意将本文投稿至《商业人工智能学报》评审流程',
      'sub.journalHint': '勾选后，稿件在峰会评审结束后可转入该刊特刊流程；版面费与注册费分开结算。',
      'sub.s4': '上传稿件',
      'sub.s4d': '仅支持 .docx / .doc，单个文件不超过 20 MB。为满足双盲要求，请删除文中的作者姓名、单位与基金信息。',
      'sub.dropTitle': '点击或拖拽上传 Word 稿件',
      'sub.dropHint': '.docx / .doc，≤ 20 MB',
      'sub.s5': '声明',
      'sub.ethicsText': '我确认本稿为原创、未一稿多投；涉及人类受试者的研究已获得所属机构伦理批准；并同意按峰会双盲流程接受评审。',
      'sub.submit': '提交稿件',
      'sub.submitting': '提交中…',
      'sub.success': '投稿成功，稿件编号 {code}',
      'sub.needTemplate': '投稿模板',
      'sub.reprintHint': '再报告类型可不上传全文，仅提交题目与摘要。',

      'rv.title': '审稿台',
      'rv.sub': '双盲评审：稿件不含作者与单位信息',
      'rv.pending': '待评审',
      'rv.done': '已完成',
      'rv.empty': '暂无分配给你的评审任务',
      'rv.select': '从左侧选择一份稿件开始评审',
      'rv.track': '分论坛',
      'rv.type': '类型',
      'rv.code': '稿件编号',
      'rv.file': '下载稿件',
      'rv.abstract': '摘要',
      'rv.score': '评分（1–5）',
      'rv.originality': '原创性',
      'rv.method': '方法严谨性',
      'rv.significance': '重要性',
      'rv.clarity': '写作清晰度',
      'rv.commentsAuthor': '给作者的意见',
      'rv.commentsChair': '给主席的保密意见',
      'rv.commentsAuthorHint': '至少 30 字符。请给出具体、可执行的修改建议，语气专业。',
      'rv.recommendation': '评审结论',
      'rv.rec.accept': '接收',
      'rv.rec.minor': '小修后接收',
      'rv.rec.major': '大修后再审',
      'rv.rec.reject': '不接收',
      'rv.saveDraft': '保存草稿',
      'rv.submit': '提交评审',
      'rv.submitted': '评审已提交',
      'rv.saved': '草稿已保存',
      'rv.readonly': '该评审已提交，不能再次修改',

      'ad.title': '管理后台',
      'ad.sub': '稿件分派、双盲送审与录用决策',
      'ad.tabSubs': '稿件',
      'ad.tabUsers': '用户',
      'ad.stat.total': '稿件总数',
      'ad.stat.pending': '待初审',
      'ad.stat.review': '复审中',
      'ad.stat.accepted': '已录用',
      'ad.stat.journal': '愿投学报',
      'ad.stat.reviewers': '审稿人',
      'ad.stat.authors': '作者',
      'ad.stat.pendingReviews': '未完成评审',
      'ad.filterStatus': '全部状态',
      'ad.filterTrack': '全部论坛',
      'ad.search': '搜索题目、编号或作者',
      'ad.code': '编号',
      'ad.paper': '稿件',
      'ad.track': '论坛',
      'ad.status': '状态',
      'ad.reviews': '评审',
      'ad.date': '提交时间',
      'ad.assign': '分派审稿人',
      'ad.assignBtn': '分派',
      'ad.assigned': '已分派审稿人',
      'ad.removeAssign': '移除',
      'ad.statusActions': '状态操作',
      'ad.setStatus': '更新状态',
      'ad.note': '备注 / 处理意见',
      'ad.noteHint': '录用或不录用时填写，将展示给作者。',
      'ad.role': '角色',
      'ad.active': '状态',
      'ad.enable': '启用',
      'ad.disable': '停用',
      'ad.subCount': '投稿数',
      'ad.resetPwd': '重置密码',
      'ad.saved': '已更新',
      'ad.noReviews': '尚未分派审稿人',
      'ad.owner': '投稿账号',
      'ad.journalYes': '愿投学报',

      'st.submitted': '投稿成功',
      'st.initial': '初审中',
      'st.review': '复审中',
      'st.accepted': '录用',
      'st.rejected': '不录用',
      'track.A': '分论坛 A · 工程与技术',
      'track.B': '分论坛 B · 社会、市场与治理',
      'track.MAIN': '主会场 · PPt 展示',
      'pt.oral': '口头报告',
      'pt.wip': '工作论文',
      'pt.reprint': '再报告',

      'common.close': '关闭',
      'common.cancel': '取消',
      'common.confirm': '确定',
      'common.loading': '加载中…',
      'common.optional': '选填',
      'common.required': '必填',
      'common.network': '网络异常，请稍后再试',
      'common.logoutDone': '已退出登录',
      'common.notFound': '页面不存在',
      'common.all': '全部',
    },

    en: {
      'brand.cn': 'Inaugural Hong Kong Young Scholars Summit',
      'brand.en': '首届香港青年学者峰会',

      'nav.about': 'About',
      'nav.tracks': 'Tracks',
      'nav.types': 'Submission',
      'nav.timeline': 'Timeline',
      'nav.publication': 'Publication',
      'nav.committee': 'Committee',
      'nav.fees': 'Fees',
      'nav.login': 'Sign in',
      'nav.dashboard': 'My submissions',
      'nav.review': 'Review desk',
      'nav.admin': 'Admin',
      'nav.logout': 'Sign out',
      'nav.submit': 'Submit a paper',

      'hero.badge': 'March 2027 · Hong Kong',
      'hero.title': 'The Inaugural Hong Kong Young Scholars Summit',
      'hero.subtitle': '首届香港青年学者峰会',
      'hero.theme': 'Intelligent Systems and Sustainable Futures: Interdisciplinary Perspectives from Young Scholars',
      'hero.themeAlt': '智能系统与可持续未来——青年学者的跨学科视角',
      'hero.lead': 'A low-threshold, citable English-language presentation opportunity for young researchers in Hong Kong and beyond, and a source of ethically sourced special-issue papers for the two partner journals.',
      'hero.ctaPrimary': 'Submit your paper',
      'hero.ctaSecondary': 'Download template',
      'hero.tips': 'Submission guide',
      'hero.tipsBody': 'The submission and review system is provided by <strong>Microsoft</strong>. First click "Download template" on the right and edit your paper roughly into that format (it need not be polished; the typesetting team will refine it later). Then click "Submit now" on the left to register an account, open the submission page, click "+Create New Submission" at the top left, and choose:<br><br><strong>1. Main hall "HKYS2027"</strong><br><br><strong>2. Track 1 — Engineering and Technology Solutions for Sustainable Development</strong> (natural sciences, including but not limited to science, engineering, agriculture and medicine)<br><br><strong>3. Track 2 — Society, Market and Governance in the Age of AI</strong> (social sciences, including but not limited to humanities, business and law)',
      'hero.meta.date.label': 'Date',
      'hero.meta.date.value': '20 March 2027',
      'hero.meta.venue.label': 'Venue',
      'hero.meta.venue.value': 'LI3505, Li Dak Sum Yip Yio Chin Academic Building, City University of Hong Kong',
      'hero.meta.lang.label': 'Language',
      'hero.meta.lang.value': 'Bilingual, English authoritative',
      'hero.meta.review.label': 'Review',
      'hero.meta.review.value': 'Double-blind',

      'slide.1.badge': 'March 2027 · Hong Kong',
      'slide.1.l1': 'The Inaugural Hong Kong Young Scholars Summit',
      'slide.1.l2': '首届香港青年学者峰会',
      'slide.1.sub': 'Intelligent Systems and Sustainable Futures: Interdisciplinary Perspectives from Young Scholars',
      'slide.2.badge': 'Two tracks · One main hall',
      'slide.2.l1': 'One main hall, two parallel tracks',
      'slide.2.l2': 'Engineering for Sustainability · AI, Society and Governance',
      'slide.2.sub': 'Track A covers engineering and technology for sustainable development; Track B examines society, markets and governance in the age of AI. Each paper receives two reviewers.',
      'slide.3.badge': 'Call for papers open',
      'slide.3.l1': 'Submit your paper now',
      'slide.3.l2': 'Submit your manuscript by January 2027',
      'slide.3.sub': 'Upload your Word manuscript for double-blind review; accepted papers are presented in the tracks and may enter the Journal of Business Artificial Intelligence special issue.',

      'slide.4.badge': 'Regional view',
      'slide.4.l1': 'From Hong Kong to the Bay Area and beyond',
      'slide.4.l2': '从香港出发，连接湾区与全国',
      'slide.5.badge': 'City to city',
      'slide.5.l1': 'Research that travels between cities',
      'slide.5.l2': '让不同城市的研究彼此看见',
      'slide.6.badge': 'On campus',
      'slide.6.l1': 'Bringing the debate back to campus',
      'slide.6.l2': 'The University of Hong Kong',
      'slide.7.badge': 'Double-blind review',
      'slide.7.l1': 'Every work-in-progress gets a fair hearing',
      'slide.7.l2': 'Two reviewers, written comments, clear decisions',
      'slide.8.badge': 'March 2027',
      'slide.8.l1': 'See you in Hong Kong',
      'slide.8.l2': 'Submit by January 2027',

      'video.num': 'Summit film',
      'video.title': 'A workshop-style summit built for young scholars',
      'video.lead': 'The summit is not about scale. It is about giving every work-in-progress a fair hearing: double-blind review before, real discussion during, and a publication route afterwards.',
      'video.pending': 'The summit film is being edited and will replace this frame',
      'video.p1.t': 'Double-blind review',
      'video.p1.d': 'Two reviewers per paper, comments returned.',
      'video.p2.t': 'Real discussion',
      'video.p2.d': 'Main hall first, then the tracks.',
      'video.p3.t': 'Publication route',
      'video.p3.d': 'Accepted papers enter journal special issues.',

      'about.num': '01 · Positioning',
      'about.title': 'A workshop-style, interdisciplinary academic summit',
      'about.lead': 'This edition is designed as an interdisciplinary workshop for young scholars rather than a large industry summit or a high-level policy forum. It serves three purposes.',
      'about.c1.t': 'A citable presentation opportunity',
      'about.c1.d': 'A low-threshold, citable English-language venue where early-stage research can be presented publicly and receive peer feedback.',
      'about.c2.t': 'Ethical special-issue pipelines',
      'about.c2.d': 'Submissions feed special issues of the two partner journals, with a fully traceable submission, review and scheduling record.',
      'about.c3.t': 'A summit that runs every year',
      'about.c3.d': 'Building lasting influence among young scholars in Hong Kong and across the Greater Bay Area.',

      'tracks.num': '02 · Tracks',
      'tracks.title': 'One main hall, two parallel tracks',
      'tracks.lead': 'Two parallel tracks follow the two themes of sustainable industrial transition and artificial intelligence, preceded by an open main-hall showcase.',
      'tracks.a.tag': 'Track 1',
      'tracks.a.title': 'Engineering and Technology Solutions for Sustainable Development',
      'tracks.a.cn': '面向可持续发展的工程与技术方案',
      'tracks.a.scope': 'Green technology, energy and environmental engineering, industrial intelligence, algorithms and systems, health engineering.',
      'tracks.a.journal': 'Linked to the Journal of Business Artificial Intelligence and the Chinese Journal of Science and Engineering.',
      'tracks.b.tag': 'Track 2',
      'tracks.b.title': 'Society, Markets and Governance in the Age of AI',
      'tracks.b.cn': '人工智能时代下的社会、市场与治理',
      'tracks.b.scope': 'Management, economics, education, communication, public governance, consumer and organisational behaviour.',
      'tracks.b.journal': 'Linked to the Journal of Business Artificial Intelligence and Contemporary Social Science Insights.',
      'tracks.main.tag': 'Main Hall',
      'tracks.main.title': 'PPT showcase and research reports',
      'tracks.main.desc': 'More confident authors are invited to present in the main hall before the parallel tracks; 3–5 papers are expected. Main-hall presentations are automatically eligible for the Best Paper Award.',

      'types.num': '03 · Submission',
      'types.title': 'Submission types and awards',
      'types.lead': 'Two types are accepted: unpublished papers, and re-presentation of published work. Each paper is submitted once.',
      'types.c1.t': 'Unpublished paper',
      'types.c1.d': 'A completed paper or work in progress, with a 15–20 minute presentation and Q&A; extended abstracts of ongoing work are welcome.',
      'types.c2.t': 'Re-presentation of published work',
      'types.c2.d': 'Programme only; not counted as a submission or award entry.',
      'types.c3.t': 'Re-presentation',
      'types.c3.d': 'Re-presentation of published work; programme only, not counted as a submission or award entry.',
      'types.awards.t': 'Awards',
      'types.awards.d': 'Four Best Young Scholar Paper Awards (two per track, adjustable), issued as electronic and printed certificates without cash prizes; main-hall presenters are eligible for the Summit Best Paper Award.',
      'types.note': 'All submissions go through Microsoft CMT as Word documents. Author details are kept separate from the manuscript to support double-blind review. Sign in to CMT with a Microsoft, Google or ORCID account before submitting.',

      'timeline.num': '04 · Timeline',
      'timeline.title': 'Tentative timeline',
      'timeline.lead': 'The call opens in December 2026 with rolling review and staged acceptance: submit early, be reviewed early. Deadline 10 March 2027, summit on 20 March 2027.',
      'timeline.d1': 'December 2026',
      'timeline.t1': 'Round 1 call opens',
      'timeline.x1': 'CMT opens for submissions; call and template released. Early submissions are reviewed first.',
      'timeline.d2': 'January 2027',
      'timeline.t2': 'Review round 1 · first acceptances',
      'timeline.x2': 'The first batch goes to double-blind review; first acceptance letters go out in late January.',
      'timeline.d3': 'February 2027',
      'timeline.t3': 'Review round 2 · second acceptances',
      'timeline.x3': 'The second batch is reviewed and accepted; authors not accepted may revise and resubmit in the next round.',
      'timeline.d4': '10 March 2027',
      'timeline.t4': 'Submission closes · final round',
      'timeline.x4': 'Submissions close at 23:59 HKT on 10 March; final decisions are issued by 15 March.',
      'timeline.d5': '20 March 2027',
      'timeline.t5': 'Summit',
      'timeline.x5': 'Main hall and parallel tracks; special issues scheduled afterwards.',
      'timeline.countdown': 'days until the summit',

      'pub.num': '05 · Publication',
      'pub.title': 'Publication outlets',
      'pub.lead': 'Papers accepted by this summit are published in the Journal of Business Artificial Intelligence.',
      'pub.j1': 'Chinese Journal of Science and Engineering',
      'pub.tag.indexed': 'Indexed in VIP',
      'pub.j1.issn': 'Print ISSN 3107-0841 · Online ISSN 3106-4132',
      'pub.j1.d': 'Dual-ISSN journal indexed by VIP, receiving Track 1 submissions.',
      'pub.j2': 'Contemporary Social Science Insights',
      'pub.j2.issn': 'Print ISSN 3107-0827 · Online ISSN 3105-6407',
      'pub.j2.d': 'Dual-ISSN journal indexed by VIP, receiving Track 2 submissions.',
      'pub.j3': 'Journal of Business Artificial Intelligence',
      'pub.j3.sub': 'Flagship outlet of this summit',
      'pub.j3.d': 'Papers presented at this summit will be transferred to this journal for publication.',
      'pub.partner': 'These two are partner journals indexed by VIP. Submit directly to zeyu-editor@apaph.com to receive a discount on the article processing charge.',
      'pub.tpl': 'Download template',
      'pub.note': 'Conference re-presentation is allowed; special-issue papers must not be published elsewhere and follow double-blind and publication-ethics requirements.',

      'com.num': '06 · Committee',
      'com.title': 'Organisation',
      'com.lead': 'Hosted by Stillpoint Capital (Hong Kong), with co-hosts and supporting organisations confirmed progressively. Only confirmed organisations are listed.',
      'com.g1': 'Host',
      'com.host': 'Stillpoint Capital (Hong Kong) Holdings Limited',
      'com.g2': 'Co-hosts',
      'com.co1': 'Chinese Students and Scholars Association, City University of Hong Kong (CSSA)',
      'com.co2': 'Asia Pacific Academic Press (Hong Kong)',
      'com.co3': 'Contemporary Digital Intelligence Governance Think Tank',
      'com.g3': 'Supporting organisations',
      'com.sup1': 'ByteDance TRAE',
      'com.sup2': 'Zhihu',
      'com.sup3': 'Microsoft CMT',
      'com.logos': 'Supporting and partner institutions',
      'com.g4': 'Chairs',
      'com.r4': 'Summit chair',
      'com.r5': 'Track chairs',
      'com.tbd': 'To be announced',

      'fees.num': '07 · Fees',
      'fees.title': 'Registration fees',
      'fees.lead': 'Accepted authors pay no registration fee and only the article processing charge for the accepted paper; attendees pay a registration fee of CNY 50 per person.',
      'fees.free': '0',
      'fees.freeLabel': 'registration fee',
      'fees.authorTag': 'Authors',
      'fees.authorDesc': 'No registration fee after acceptance; the article processing charge for the Journal of Business Artificial Intelligence applies.',
      'fees.attendeeTag': 'Attendees',
      'fees.attendeeNum': 'CNY 50',
      'fees.attendeeUnit': 'per person',
      'fees.attendeeDesc': 'Excludes meals, travel and accommodation. Payable through the channel announced before the summit, or on site.',
      'fees.f1': 'Student presenter',
      'fees.f2': 'Non-student presenter',
      'fees.f3': 'Attendee',
      'fees.tbd': 'To be confirmed',
      'fees.d1': 'Poster and oral presenters pay the same fee, so that price does not distort acceptance decisions.',
      'fees.d2': 'Conference service fee; article processing charges excluded.',
      'fees.d3': 'Advisors, reviewers and volunteers are exempt.',
      'fees.note': 'Refunds: 80% refundable within 7 days of acceptance; no refund within 3 days of the summit. Registration does not include article processing charges; any special-issue fee will be disclosed separately in the invitation.',
      'fees.pay': 'Payment of the article processing charge: within 7 days of acceptance, transfer the amount to the designated mainland China corporate bank account of the organiser; account name, number and bank are provided with the acceptance letter. Quote your submission ID in the payment reference, then email the remittance slip to zeyu-editor@apaph.com. Receipt is confirmed within three working days.',

      'eth.num': '08 · Ethics',
      'eth.title': 'Publication ethics',
      'eth.lead': 'The following applies to all authors and reviewers.',
      'eth.l1': 'Submissions must be original and not under consideration elsewhere; conference re-presentation is allowed, but special-issue papers must not be published elsewhere.',
      'eth.l2': 'For human-subject research, authors must obtain institutional ethics approval themselves; the secretariat does not provide IRB review, and a confirmation box is included in the submission form.',
      'eth.l3': 'Review is double-blind. Reviewers must not disclose manuscript content to third parties or use unpublished material.',
      'eth.l4': 'Conflicts of interest must be declared; reviewers should recuse themselves where co-authorship, affiliation or family relationships apply.',

      'cta.title': 'Submit your paper now',
      'cta.desc': 'Create an author account to upload your Word manuscript and follow initial screening, peer review and the final decision from your dashboard.',
      'cta.btn': 'Start submission',
      'cta.btn2': 'View template',

      'footer.about': 'The Inaugural Hong Kong Young Scholars Summit is hosted by Stillpoint Capital (Hong Kong) and co-hosted by City University of Hong Kong CSSA and Hong Kong Asia-Pacific Academic Press.',
      'footer.links': 'Navigation',
      'footer.contact': 'Contact',
      'footer.contactLine': 'Secretariat: zeyu-editor@apaph.com',
      'footer.rights': '© 2027 Inaugural Hong Kong Young Scholars Summit',
      'footer.note': 'Official submission and review system of the summit.',

      'auth.loginTitle': 'Sign in',
      'auth.registerTitle': 'Create account',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.password2': 'Confirm password',
      'auth.name': 'Full name',
      'auth.affiliation': 'Affiliation',
      'auth.login': 'Sign in',
      'auth.register': 'Create account',
      'auth.toRegister': 'No account yet? Register',
      'auth.toLogin': 'Already registered? Sign in',
      'auth.asideTitle': 'Giving young research a scholarly stage.',
      'auth.asideText': 'Register to submit papers and follow review progress. Reviewer and administrator access is granted by the secretariat.',
      'auth.asideQuote': '“A low-threshold, citable English-language presentation opportunity for young researchers.”',
      'auth.demo': 'Demo accounts',
      'auth.needLogin': 'Please sign in to continue',

      'dash.title': 'My submissions',
      'dash.sub': 'Track status, read reviewer comments and download receipts',
      'dash.new': 'New submission',
      'dash.empty': 'No submissions yet',
      'dash.emptyHint': 'Click “New submission”, prepare your Word manuscript from the template, then upload.',
      'dash.count': '{n} submission(s)',
      'dash.reviewCount': '{n} review(s) received',
      'dash.detail': 'View details',
      'dash.journal': 'Opted into JBAI',
      'dash.file': 'Download manuscript',
      'dash.noFile': 'No file uploaded',
      'dash.timeline': 'Progress',
      'dash.reviews': 'Reviewer comments',
      'dash.noReviews': 'No reviewer comments returned yet.',
      'dash.recommendation': 'Recommendation',
      'dash.decision': 'Decision note',
      'dash.submittedAt': 'Submitted',
      'dash.code': 'Submission ID',
      'dash.track': 'Track',
      'dash.type': 'Type',
      'dash.authors': 'Authors',
      'dash.contact': 'Corresponding author',
      'dash.keywords': 'Keywords',
      'dash.abstract': 'Abstract',
      'dash.ethics': 'Ethics',
      'dash.ethicsYes': 'Originality and ethics confirmed',

      'sub.title': 'Online submission',
      'sub.sub': 'Download the template, prepare your Word manuscript, then upload',
      'sub.template': 'Download Word template',
      'sub.s1': 'Manuscript information',
      'sub.s1d': 'Track and paper type determine review grouping and the linked journal.',
      'sub.track': 'Track',
      'sub.paperType': 'Submission type',
      'sub.paperTitle': 'Title',
      'sub.abstract': 'Abstract',
      'sub.abstractHint': '150–300 English words, or 400–600 Chinese characters; minimum 100 characters.',
      'sub.keywords': 'Keywords',
      'sub.keywordsHint': '3–6 keywords separated by semicolons.',
      'sub.s2': 'Authors',
      'sub.s2d': 'List all authors and mark one corresponding author. Author details are used for logistics only and never enter the review file.',
      'sub.authorName': 'Name',
      'sub.authorAffiliation': 'Affiliation',
      'sub.authorEmail': 'Email',
      'sub.corresponding': 'Corresponding',
      'sub.addAuthor': 'Add author',
      'sub.remove': 'Remove',
      'sub.s3': 'Journal option',
      'sub.journal': 'I am willing to submit this paper to the Journal of Business Artificial Intelligence review process',
      'sub.journalHint': 'If selected, the paper may enter the journal’s special-issue process after the summit review. Article processing charges are separate from registration.',
      'sub.s4': 'Upload',
      'sub.s4d': 'Only .docx / .doc, up to 20 MB. To keep review double-blind, remove author names, affiliations and funding information from the file.',
      'sub.dropTitle': 'Click or drop your Word manuscript here',
      'sub.dropHint': '.docx / .doc, ≤ 20 MB',
      'sub.s5': 'Declaration',
      'sub.ethicsText': 'I confirm this paper is original and not under consideration elsewhere; human-subject research has obtained institutional ethics approval; and I agree to double-blind review under the summit’s policy.',
      'sub.submit': 'Submit manuscript',
      'sub.submitting': 'Submitting…',
      'sub.success': 'Submitted successfully, ID {code}',
      'sub.needTemplate': 'Template',
      'sub.reprintHint': 'Re-presentations may skip the full text and submit only title and abstract.',

      'rv.title': 'Review desk',
      'rv.sub': 'Double-blind review: manuscripts contain no author or affiliation details',
      'rv.pending': 'Pending',
      'rv.done': 'Completed',
      'rv.empty': 'No review assignments yet',
      'rv.select': 'Select a manuscript on the left to begin',
      'rv.track': 'Track',
      'rv.type': 'Type',
      'rv.code': 'Submission ID',
      'rv.file': 'Download manuscript',
      'rv.abstract': 'Abstract',
      'rv.score': 'Scores (1–5)',
      'rv.originality': 'Originality',
      'rv.method': 'Methodological rigour',
      'rv.significance': 'Significance',
      'rv.clarity': 'Clarity',
      'rv.commentsAuthor': 'Comments to authors',
      'rv.commentsChair': 'Confidential comments to the chair',
      'rv.commentsAuthorHint': 'At least 30 characters. Be specific, actionable and professional.',
      'rv.recommendation': 'Recommendation',
      'rv.rec.accept': 'Accept',
      'rv.rec.minor': 'Minor revision',
      'rv.rec.major': 'Major revision',
      'rv.rec.reject': 'Reject',
      'rv.saveDraft': 'Save draft',
      'rv.submit': 'Submit review',
      'rv.submitted': 'Review submitted',
      'rv.saved': 'Draft saved',
      'rv.readonly': 'This review has been submitted and can no longer be edited',

      'ad.title': 'Administration',
      'ad.sub': 'Assignment, double-blind review and editorial decisions',
      'ad.tabSubs': 'Submissions',
      'ad.tabUsers': 'Users',
      'ad.stat.total': 'Submissions',
      'ad.stat.pending': 'To screen',
      'ad.stat.review': 'In review',
      'ad.stat.accepted': 'Accepted',
      'ad.stat.journal': 'Opted into JBAI',
      'ad.stat.reviewers': 'Reviewers',
      'ad.stat.authors': 'Authors',
      'ad.stat.pendingReviews': 'Open reviews',
      'ad.filterStatus': 'All statuses',
      'ad.filterTrack': 'All tracks',
      'ad.search': 'Search title, ID or author',
      'ad.code': 'ID',
      'ad.paper': 'Manuscript',
      'ad.track': 'Track',
      'ad.status': 'Status',
      'ad.reviews': 'Reviews',
      'ad.date': 'Submitted',
      'ad.assign': 'Assign reviewer',
      'ad.assignBtn': 'Assign',
      'ad.assigned': 'Assigned reviewers',
      'ad.removeAssign': 'Remove',
      'ad.statusActions': 'Status',
      'ad.setStatus': 'Update status',
      'ad.note': 'Note / decision',
      'ad.noteHint': 'Shown to the author when accepting or declining.',
      'ad.role': 'Role',
      'ad.active': 'State',
      'ad.enable': 'Enable',
      'ad.disable': 'Disable',
      'ad.subCount': 'Submissions',
      'ad.resetPwd': 'Reset password',
      'ad.saved': 'Updated',
      'ad.noReviews': 'No reviewer assigned yet',
      'ad.owner': 'Account',
      'ad.journalYes': 'Opted into JBAI',

      'st.submitted': 'Submitted',
      'st.initial': 'Initial screening',
      'st.review': 'In peer review',
      'st.accepted': 'Accepted',
      'st.rejected': 'Declined',
      'track.A': 'Track A · Engineering & Technology',
      'track.B': 'Track B · Society, Markets & Governance',
      'track.MAIN': 'Main hall · PPT showcase',
      'pt.oral': 'Oral presentation',
      'pt.wip': 'Working paper',
      'pt.reprint': 'Re-presentation',

      'common.close': 'Close',
      'common.cancel': 'Cancel',
      'common.confirm': 'Confirm',
      'common.loading': 'Loading…',
      'common.optional': 'optional',
      'common.required': 'required',
      'common.network': 'Network error, please try again',
      'common.logoutDone': 'Signed out',
      'common.notFound': 'Page not found',
      'common.all': 'All',
    },
  };

  const LANG_KEY = 'hkys_lang';

  function getLang() {
    const v = localStorage.getItem(LANG_KEY);
    return v === 'en' ? 'en' : 'zh';
  }

  function t(key, vars) {
    let s = (DICT[getLang()] && DICT[getLang()][key]) ?? DICT.zh[key] ?? key;
    if (vars) for (const k of Object.keys(vars)) s = s.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
    return s;
  }

  function applyI18n(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = val;
      else el.textContent = val;
    });
    scope.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.documentElement.setAttribute('lang', getLang() === 'zh' ? 'zh-Hans' : 'en');
  }

  function setLang(l) {
    localStorage.setItem(LANG_KEY, l);
    location.reload();
  }

  function mountLangSwitch() {
    const box = document.getElementById('langSwitch');
    if (!box) return;
    const lang = getLang();
    box.innerHTML = `
      <button type="button" class="${lang === 'zh' ? 'on' : ''}" data-lang="zh">中文</button>
      <button type="button" class="${lang === 'en' ? 'on' : ''}" data-lang="en">EN</button>`;
    box.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', () => setLang(b.dataset.lang))
    );
  }

  async function api(url, opts = {}) {
    const init = { method: opts.method || 'GET', credentials: 'same-origin', headers: {} };
    if (opts.body instanceof FormData) {
      init.body = opts.body;
    } else if (opts.body !== undefined) {
      init.headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(opts.body);
    }
    let res;
    try {
      res = await fetch(url, init);
    } catch {
      throw new Error(t('common.network'));
    }
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    if (!res.ok || (data && data.ok === false)) {
      const msg = data && data.message ? data.message[getLang()] || data.message.zh : t('common.network');
      const err = new Error(msg);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  function toast(message, type = '') {
    let box = document.querySelector('.toast-box');
    if (!box) {
      box = document.createElement('div');
      box.className = 'toast-box';
      document.body.appendChild(box);
    }
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3600);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function statusPill(status) {
    const key = 'st.' + status;
    return `<span class="pill ${esc(status)}">${esc(t(key))}</span>`;
  }

  function mountTips() {
    const wrap = document.querySelector('.tips-wrap');
    if (!wrap) return;
    const btn = wrap.querySelector('.tips-btn');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', () => {
      if (wrap.classList.contains('is-open')) {
        wrap.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  async function mountHeader() {
    mountLangSwitch();
    const area = document.getElementById('userArea');
    if (!area) return null;
    let user = null;
    try {
      const data = await api('/api/auth/me');
      user = data.user;
    } catch {
      user = null;
    }

    if (!user) {
      area.innerHTML = `<a class="btn btn-ghost btn-sm" href="/login.html">${esc(t('nav.login'))}</a>`;
      return null;
    }

    const desk = [];
    if (user.role === 'admin') {
      desk.push(`<a class="btn btn-ghost btn-sm" href="/admin.html">${esc(t('nav.admin'))}</a>`);
    }
    if (user.role === 'reviewer' || user.role === 'admin') {
      desk.push(`<a class="btn btn-ghost btn-sm" href="/review.html">${esc(t('nav.review'))}</a>`);
    }
    desk.push(`<a class="btn btn-ghost btn-sm" href="/dashboard.html">${esc(t('nav.dashboard'))}</a>`);
    desk.push(
      `<button class="btn btn-ghost btn-sm" type="button" id="logoutBtn">${esc(t('nav.logout'))}</button>`
    );
    area.innerHTML = desk.join('');
    const out = document.getElementById('logoutBtn');
    if (out)
      out.addEventListener('click', async () => {
        await api('/api/auth/logout', { method: 'POST' });
        location.href = '/';
      });
    return user;
  }

  /** 受保护页面启动：未登录跳转登录页并回跳 */
  async function bootProtected(roles) {
    mountLangSwitch();
    let user = null;
    try {
      const data = await api('/api/auth/me');
      user = data.user;
    } catch {}
    if (!user) {
      location.href = `/login.html?next=${encodeURIComponent(location.pathname + location.search)}`;
      return null;
    }
    if (roles && !roles.includes(user.role)) {
      location.href = '/dashboard.html';
      return null;
    }
    await mountHeader();
    return user;
  }

  window.HKYS = {
    t,
    getLang,
    setLang,
    applyI18n,
    mountHeader,
    bootProtected,
    api,
    toast,
    esc,
    fmtDate,
    statusPill,
  };

  document.addEventListener('DOMContentLoaded', () => {
    applyI18n();
    mountHeader();
    mountTips();
  });
})();
