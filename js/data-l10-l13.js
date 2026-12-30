/* ============================================================
   第10讲、第11讲、第12讲（含青山镍劫案例）、第13讲：零基础精学模块
   覆盖 Ch.29, Ch.28, Ch.20–21, Ch.22 + 课堂全部留白大题精解
   ============================================================ */
window.CF_DATA = window.CF_DATA || {};
window.CF_DATA.coreLectures = window.CF_DATA.coreLectures || [];

window.CF_DATA.coreLectures.push(
  /* ==================== 第10讲 ==================== */
  {
    id: "l10",
    num: "10",
    shortTitle: "公司治理",
    title: "第10讲 公司治理：董事会、高管激励、监管与全球治理模式",
    teacher: "李怡宗 教授 · Ch.29 + 中国特色现代国企治理",
    priority: "核心精学 · 必考概念辨析",
    summary: "如何防止高管掏空公司、也防止控股股东盘剥小股东？系统梳理内部治理（董事会、薪酬、国企党委前置把关）、外部治理（代理权争夺、敌意收购、SOX监管）以及全球治理差异（双重股权、金字塔隧道效应、银企集团与财阀）。",
    tags: ["董事会独立性", "中国特色国企治理", "期权倒填", "SOX法案", "双重股权/金字塔", "隧道效应"],
    intuition: `
      <p><strong>零基础抓核心矛盾：</strong>公司治理（Corporate Governance）就是一整套“<strong>胡萝卜（激励）+ 大棒（监督惩罚）</strong>”的制度安排，用来解决两类代理冲突：</p>
      <ul>
        <li><strong>第一类代理冲突（股权分散，如美/英）：</strong>职业经理人 vs 广大中小股东（怕高管偷懒、坐私人飞机、盲目建商业帝国）。</li>
        <li><strong>第二类代理冲突（股权集中，如欧/亚/新兴市场）：</strong>控股大股东/家族 vs 中小股东（怕大股东用双重股权或金字塔结构，花极少钱控制公司，再通过关联交易<strong>“挖隧道”掏空上市公司</strong>！）。</li>
      </ul>
    `,
    sections: [
      {
        id: "l10-s1",
        title: "一、董事会监督与中国特色现代国有企业治理",
        content: `
          <h3>1. 董事的三类身份与董事会两大实证规律</h3>
          <ul>
            <li><strong>内部董事：</strong>现任/前任员工或其家属；<strong>灰色董事：</strong>虽非员工但与公司有业务往来（如律所/供应商/投行）；<strong>独立董事（外部董事）：</strong>无直接或潜在利益联系，最可能代表中小股东，像“守门员”。</li>
            <li><strong>董事会被俘获（Captured Board）：</strong>CEO 在位越久、尤其当 <strong>CEO 兼任董事长（两职合一）</strong> 时，董事会越容易沦为橡皮图章。</li>
            <li><strong>董事会规模效应（Yermack, 1996）：</strong><strong>规模较小的董事会</strong>沟通效率更高、搭便车少，与更高的公司价值和绩效显著正相关（刚上市或 LBO 后董事会通常较小，并购后易膨胀）。</li>
            <li><strong>其他监督者：</strong>证券分析师、债权人、内部员工、监管机构（SEC/证监会），以及中国的<strong>党组织</strong>。</li>
          </ul>
          <h3>2. 中国特色现代国有企业治理（2026 课件新增重点！）</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>治理主体</th><th>法定角色与权限边界</th></tr></thead>
              <tbody>
                <tr><td><strong>股东会 / 出资人</strong></td><td>最终决定权（法定重大事项）。</td></tr>
                <tr><td><strong>党委（党组）</strong></td><td><strong>“把方向、管大局、保落实”</strong>——对重大经营管理事项（<strong>“三重一大”</strong>：重大决策、重要人事任免、重大项目安排、大额资金运作）进行<strong>前置研究讨论</strong>（必经程序），但<strong>前置研究 ≠ 最终决策</strong>（不得以党委会代替董事会）。</td></tr>
                <tr><td><strong>董事会</strong></td><td>公司治理的中心、经营决策主体——必须独立审议表决（不得“只举手不审议”）。</td></tr>
                <tr><td><strong>经理层</strong></td><td>在授权范围内拟订并组织执行。</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>国企 vs 非公企业党组织对比：</strong>国企党组织发挥<strong>领导作用</strong>（融入治理、前置把关）；非公（民营/外资）企业党组织发挥<strong>政治核心与政治引领作用</strong>（引导合法合规、凝聚职工，无强制性法定经营决策权）。五步闭环：动议 → 党委前置研究 → 董事会/股东会审议 → 经理层执行 → 纪委/审计监督留痕。</p>
        `
      },
      {
        id: "l10-s2",
        title: "二、高管薪酬激励、股东直接行动与接管威胁",
        content: `
          <ul>
            <li><strong>薪酬绩效敏感性（Jensen & Murphy, 1990）：</strong>公司价值每涨 <span class='cur'>$</span>1000，CEO 薪酬平均仅增 <strong><span class='cur'>$</span>3.25</strong>（其中 <span class='cur'>$</span>2 来自持股）。激励太弱没动力，激励太强又让风险厌恶的 CEO 承担过多风险，需要权衡。</li>
            <li><strong>股权激励的阴暗面：</strong>① 操纵消息发布时点（Yermack 1997：发期权前放坏消息压股价）；② <strong>期权倒填日期（Backdating, Lie 2005）</strong>——事后把授予日篡改到股价最低谷（现 SEC 要求授予后 2 天内披露）。</li>
            <li><strong>股东的三大直接行动（最后防线）：</strong>① <strong>股东进言 / 股东行动主义（Activism）</strong>（养老基金等积极投资者往往私下沟通就能促成改革）；② <strong>股东批准</strong>（如高管薪酬表决 <em>Say on Pay</em>）；③ <strong>代理权争夺（Proxy Contest）</strong>（推举竞争董事，Dodd & Warner 1983 发现即便最终败选，宣告代理权争夺仍使股价平均涨 <strong>8%</strong>！）。</li>
            <li><strong>保护管理层与外部控制权市场：</strong>IRRC 统计了 24 项反收购/保护管理层条款（毒丸、交错董事会等），Gompers et al. (2003) 证明限制股东权力的公司绩效显著更差。活跃的<strong>敌意收购市场</strong>是解雇低效高管的终极威慑。</li>
          </ul>
        `
      },
      {
        id: "l10-s3",
        title: "三、政府监管法案与全球公司治理模式比较",
        content: `
          <h3>1. 四大监管支柱</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>法案/规则</th><th>核心要求与影响</th></tr></thead>
              <tbody>
                <tr><td><strong>萨班斯法案 SOX (2002)</strong></td><td>三大核心：① <strong>审计独立</strong>（限非审计业务、每5年轮换审计师、审计委全独立且含财务专家）；② <strong>严惩造假</strong>（CEO/CFO 亲自签字保证财报，最高罚500万/判20年，财报重述需退回奖金股票利润）；③ <strong>404条款内控</strong>（大幅推高小公司合规成本）。</td></tr>
                <tr><td><strong>英国卡德伯里委员会 (1992)</strong></td><td>建议审计/薪酬委独立、<strong>CEO不兼任董事长</strong>、设首席独立董事；实行“遵守或解释（Comply or Explain）”而非强制立法。</td></tr>
                <tr><td><strong>多德-弗兰克法案 (2010)</strong></td><td>要求独立薪酬委员会、大股东提名董事、Say on Pay、高管薪酬与“黄金降落伞”表决及不当得利追回条款（Clawback）。</td></tr>
                <tr><td><strong>内幕交易监管</strong></td><td>禁止利用未公开重大信息交易，保护外部中小投资者信心，违者面临刑罚与巨额罚款。</td></tr>
              </tbody>
            </table>
          </div>
          <h3>2. 全球公司治理的关键差异（高频考点！）</h3>
          <ul>
            <li><strong>法律起源（La Porta et al., 1998）：</strong><strong>普通法系（Common Law，英美）</strong>对中小股东保护最强，资本市场发达、股权分散；<strong>大陆/民法系（Civil Law）</strong>保护相对弱，股权高度集中。</li>
            <li><strong>控制权与现金流权分离的两种工具：</strong>
              <ul>
                <li><strong>双重股权结构（Dual-Class Shares）：</strong>如 A/B 股同股不同权（美股、港股允许，A股科创板等有特定条件允许），创始人持少量股份即可掌大权。</li>
                <li><strong>股权金字塔结构（Pyramid Structures，如佩森蒂家族）：</strong>层层控股！例：家族持 A 公司 51%，A 持 B 公司 51%，B 持 C 公司 51% → 家族对 C 拥有 <strong>100% 实际控制权（投票权链路均过半）</strong>，但<strong>现金流量权（所有权）只有 $0.51^3 = 13.27\%$！</strong></li>
                <li><strong>后果——隧道效应（Tunneling）：</strong>大股东将金字塔底层公司（自己仅享 13% 利润）的钱，通过不公允关联交易输送给顶层公司（自己享 100% 利润），盘剥小股东！导致外部融资成本升高、投票权溢价巨大。</li>
              </ul>
            </li>
            <li><strong>利益相关者模型 vs 股东至上：</strong>欧美日德等国常把员工（如德国监事会劳资共决）、社区纳入治理目标。</li>
            <li><strong>交叉持股：</strong>日本<strong>银企集团（Keiretsu）</strong>由主银行通过债权深度监督；韩国<strong>财阀（Chaebol）</strong>家族交叉持股但无共同主银行。</li>
          </ul>
        `
      }
    ],
    quickChecks: [
      {
        q: "某家族持有甲公司 60% 股权，甲公司持有乙公司 50% 股权，乙公司持有丙公司 50% 股权。该家族对丙公司的现金流量权（所有权）比例是多少？为什么这容易诱发隧道效应？",
        options: [
          "50%；因为每层都过半",
          "15%；控制权远大于现金流量权，大股东有动机将丙的利润转移到自己持股比例更高的上层公司",
          "60%；以最顶层持股为准",
          "30%；只需乘以前两层"
        ],
        answer: 1,
        explanation: "现金流量权按股权链条连乘：60% × 50% × 50% = 15%。但每层控股使家族实际控制丙公司决策，掏空丙公司 100 元转移给上层（如甲），自己在丙仅亏 15 元却在甲赚 60 元，净赚 45 元——这就是金字塔结构的隧道效应！"
      }
    ]
  },

  /* ==================== 第11讲 ==================== */
  {
    id: "l11",
    num: "11",
    shortTitle: "兼并与收购 M&A",
    title: "第11讲 兼并与收购：动机、换股计算、反收购防御与搭便车",
    teacher: "刘晓蕾 教授 · Ch.28.1–28.6 + 中国“并购六条”与海光/科兴/宝万案例",
    priority: "核心精学 · 必考计算+案例",
    summary: "深度解析并购为何常常肥了目标股东、瘦了收购方？吃透现金/换股收购 NPV 公式与 2025 海光-曙光实战计算、风险套利、毒丸/分级董事会/白衣骑士/露华浓规则/金色降落伞，以及 LBO 与挤出合并如何破解搭便车问题。",
    tags: ["协同效应", "换股比例公式", "海光-曙光案例", "毒丸/白衣骑士", "露华浓规则", "搭便车与LBO"],
    labId: "lab-ma",
    intuition: `
      <p><strong>零基础先看并购界最反直觉的数据：</strong>宣布收购那天，<strong>被收购的目标公司股价平均暴涨 +15%</strong>，而掏钱的<strong>收购方股价平均只涨 +1%（中位数为 0，一半都在跌！）</strong>。</p>
      <p>为什么收购方忙活半天大多给别人做嫁衣？三大原因：① <strong>收购溢价太高</strong>，把协同效应全送给了目标股东；② <strong>搭便车问题与竞价拍卖</strong>逼得收购方把出价抬到极限；③ 很多 CEO 并购根本不是为了赚钱，而是为了<strong>建商业帝国</strong>或<strong>过度自信（自负假说）</strong>！</p>
    `,
    sections: [
      {
        id: "l11-s1",
        title: "一、并购类型、浪潮、市场反应与真假并购动机",
        content: `
          <ul>
            <li><strong>中国最新政策背景：</strong>2024.04 新“国九条” → 2024.09 <strong>“并购六条”</strong>（支持新质生产力跨界并购与产业整合、引入分期支付、简化审核）→ 2025.05 修订《上市公司重大资产重组管理办法》。</li>
            <li><strong>三大类型：</strong><strong>横向并购</strong>（同行合并）、<strong>纵向并购</strong>（上下游垂直整合）、<strong>多元化并购</strong>（不相关业务，往往很难创造价值）。</li>
            <li><strong>并购浪潮特征：</strong>高度顺周期，与<strong>经济扩张和牛市正相关</strong>（1900s横向 → 1920s纵向 → 1960s多元化 → 1980s敌意收购 → 1990s战略全球化 → 2000s LBO私有化 → 2010s科技平台整合）。</li>
            <li><strong>并购市场反应三问（必背答题思路！）：</strong>
              <ol>
                <li><em>为何付溢价？</em>因为合并能产生协同效应（$S>0$），且目标股东不愿按原价卖控制权。</li>
                <li><em>为何目标股价涨幅（+15%）低于收购方出的溢价？</em>因为交易存在<strong>失败不确定性</strong>（董事会反对、监管否决）。</li>
                <li><em>为何收购方股价很少大涨？</em>因为竞价和目标方议价使<strong>收购溢价 ≈ 全部协同效应</strong>，收购方净赚接近 0（甚至因自负出高价而亏损）。</li>
              </ol>
            </li>
            <li><strong>真协同 vs 伪动机：</strong>
              <ul>
                <li><strong>真协同：</strong><strong>成本协同</strong>（比收入协同更普遍、更容易实现）、规模/范围经济、垂直整合、专业知识、垄断收益、提升效率、营业亏损税盾。</li>
                <li><strong>管理层私利与错觉：</strong>① 纯粹多元化（投资者自己分散就行）与会计 <strong>EPS 增长幻觉</strong>（高PE买低PE公司账面EPS会涨，但不创造真实价值！）；② <strong>利益冲突</strong>（公司变大高管涨薪升威望）；③ <strong>自负假说（Hubris Hypothesis, Roll 1986）</strong>（CEO 真心以为自己能救活目标公司而高估协同效应）。</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "l11-s2",
        title: "二、现金收购 vs 换股收购估值公式与并购套利",
        content: `
          <div class="formula-box">
            <div class="formula-label">现金收购 vs 换股收购正 NPV 条件（必背计算！）</div>
            <div class="formula-math cloze-target">$$\\text{现金收购：} \\text{收购溢价} \\le S \\qquad \\text{换股收购：} \\text{换股比例} = \\frac{x}{N_T} < \\frac{P_T}{P_A}\\left(1 + \\frac{S}{T}\\right)$$</div>
            <div class="formula-note">推导：换股后新股价 $\\frac{A + T + S}{N_A + x} > \\frac{A}{N_A} = P_A \\iff x < \\frac{T+S}{A}N_A$，两边同除 $N_T$ 即得上式！其中 $A, T$ 为并购前收购方/目标方总市值，$S$ 为协同效应现值。</div>
          </div>
          <ul>
            <li><strong>并购（风险）套利：</strong>例：惠普宣布用 0.6325 股换 1 股康柏；公告后惠普 <span class='cur'>$</span>18.87（隐含报价 $0.6325\\times 18.87 = \\$11.935$），康柏仅 <span class='cur'>$</span>11.08（价差 <span class='cur'>$</span>0.855）。套利者<strong>买入 1 股康柏 + 卖空 0.6325 股惠普</strong>，若并购成功稳赚价差！注意：这<strong>不是无风险套利</strong>，一旦并购告吹会巨亏。</li>
            <li><strong>税收与会计差异：</strong><strong>现金收购</strong>时目标股东须立即缴资本利得税；<strong>全换股收购</strong>可递延纳税直到未来卖股。直接买资产可按收购价调高资产账面价值（增未来折旧税盾与商誉减值税盾）。</li>
          </ul>
        `,
        examples: [
          {
            title: "课件原题（2025真题案例）· 海光信息换股吸收合并中科曙光",
            problem: "2025年5月，海光信息（换股价 PA = 143.46元）换股合并中科曙光（基准均价 PT = 72.05元，上浮10%定换股价 79.26元，总股本 NT = 14.6312 亿股），换股比例 1 : 0.5525。海光管理层认为本次并购的协同效应 S 至少是多少？",
            solution: `
              <p><strong>步骤 1（计算目标公司原市值 $T$）：</strong>$T = 72.05 \\times 14.6312\\text{亿} = \\mathbf{1054.17\\text{ 亿元}}$。</p>
              <p><strong>步骤 2（代入换股正 NPV 不等式）：</strong></p>
              <p>$$\\text{换股比例 } 0.5525 < \\frac{72.05}{143.46}\\left(1 + \\frac{S}{T}\\right) \\implies 1 + \\frac{S}{T} > \\frac{0.5525 \\times 143.46}{72.05} = 1.1001$$</p>
              <p><strong>步骤 3（得出最小协同效应）：</strong>$S/T > 10.01\\%$（本质就是上浮的 10% 收购溢价！），故 $S > 1054.17 \\times 10.01\\% \\approx \\mathbf{105.51\\text{ 亿元}}$（按精确 10% 溢价约 105.4 亿元）！</p>
            `
          }
        ]
      },
      {
        id: "l11-s3",
        title: "三、敌意收购的六大防御策略与经典案例（必考！）",
        content: `
          <p>当目标公司董事会反对收购（认为出价低、收购方股价高估、或怕自己被裁员），即为<strong>敌意收购（Hostile Takeover）</strong>，收购方常绕过董事会发起<strong>代理权争夺</strong>，而目标方则亮出以下防御武器：</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>防御策略</th><th>核心机制与价值影响</th><th>课件经典案例与法域规则</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>毒丸计划<br/>(Poison Pill)</strong></td>
                  <td>触发持股红线时，允许除收购方外的老股东以深度折扣买新股，<strong>剧烈稀释收购方股权</strong>。常巩固管理层壁垒、公布时股价多下跌。</td>
                  <td><strong>科兴生物控制权战</strong>（2016设毒丸、2018稀释强新资本，2025被英国枢密院判程序瑕疵无效后引发天价分红与退市）。美国有效（受信义义务约束）；英/欧盟禁止；中国2023新公司法引入授权资本制提供制度基础。</td>
                </tr>
                <tr>
                  <td><strong>分级分期董事会<br/>(Staggered Board)</strong></td>
                  <td>董事任期3年分3组，每年仅改选 1/3 → 收购方至少要连赢 <strong>2 年</strong>股东大会才能控盘。</td>
                  <td>美国 <strong>Airgas 案</strong>（配合毒丸成功击退 Air Products）；中国 A 股不到 10% 设置（隆平高科等曾被投服中心认定违法增设反收购条款）。</td>
                </tr>
                <tr>
                  <td><strong>白衣骑士 / 白衣护卫<br/>(White Knight/Squire)</strong></td>
                  <td>寻找友善第三方以更高价收购（骑士）或大举买特别投票权股份阻击（护卫）。</td>
                  <td>成功：<strong>宝万之争</strong>（万科引入<strong>深圳地铁</strong>接盘华润、恒大，29.38% 稳住控制权）；<br/>失败：<strong>1985 露华浓（Revlon）案</strong>——确立里程碑 <strong>Revlon Duties（露华浓规则）</strong>：一旦公司不可避免进入出售阶段，董事会唯一义务是替股东拍出<strong>最高价</strong>，不能为保高管职位偏袒出价更低的白衣骑士！</td>
                </tr>
                <tr>
                  <td><strong>金色降落伞<br/>(Golden Parachute)</strong></td>
                  <td>高管被收购解雇时获巨额离职补偿（如露华浓 CEO 拿 <span class='cur'>$</span>35m）。<strong>反直觉结论：</strong>公告时股价平均<strong>上涨</strong>、竞购方增多且溢价更高（因消除了高管死守职位的抵触！）。</td>
                  <td>实证：反而降低了管理者壁垒效应，促成高溢价成交。</td>
                </tr>
                <tr>
                  <td><strong>杠杆资本重组</strong></td>
                  <td>大举借债发巨额特别股息或回购股票，把肥肉吃光背上巨债，降低吸引力。</td>
                  <td>1986 年 <strong>FMC 公司</strong>借巨债发特别股息成功吓退恶意收购。</td>
                </tr>
                <tr>
                  <td><strong>超级多数/监管审查</strong></td>
                  <td>章程要求 >80% 票数才准并购；或借助反垄断 / 国家安全（CFIUS）否决。</td>
                  <td>2025 年美国 CFIUS 以国家安全为由强制随锐国际剥离美国丘比特公司股权。</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "l11-s4",
        title: "四、谁获得了并购价值？搭便车问题与两大破解神器",
        content: `
          <h3>1. 搭便车问题（Free Rider Problem）</h3>
          <p><strong>经典数字模型（HighLife 公司）：</strong>管理不善现价 <span class='cur'>$</span>45，若收购方入主整改可涨到 <span class='cur'>$</span>75。收购方出价 <span class='cur'>$</span>60 要约收购 50% 股份。每个小股东心想：“如果别人卖了收购成功，我<strong>不卖（搭便车）</strong>就能白白享受涨到 <span class='cur'>$</span>75，干嘛 <span class='cur'>$</span>60 卖给你？”结果人人不卖，收购流产！收购方被迫出到 <span class='cur'>$</span>75，<strong>所有利润全被目标股东拿走！</strong></p>
          <p>（注：虽然收购方可在公开披露前偷偷低价买一点<strong>举牌前股份 Toehold</strong>，但 SEC 规定持股超 5% 须在 10% 前披露，空间极有限。）</p>
          <h3>2. 破解搭便车的两大机制（必背！）</h3>
          <ol>
            <li><strong>杠杆收购（LBO，管理层发起叫 MBO）：</strong>收购方几乎不掏自有现金，而是<strong>借债收购，收购成功后合法地把这笔巨债直接背在目标公司账上</strong>！此时未卖股的小股东即使留下来，面对满身负债的新公司，每股价值也会低于要约价（但高于原价 <span class='cur'>$</span>45），<strong>无便车可搭</strong>，只好乖乖接受要约！</li>
            <li><strong>挤出合并（Freezeout Merger）：</strong>法律允许控股的收购方强制未交股的小股东<strong>按要约价卖出股份</strong>（彻底断绝留下来享 <span class='cur'>$</span>75 的幻想）。优势：<strong>不需要全付现金，可以用股票支付</strong>！</li>
          </ol>
          <p><strong>终极原因——竞价竞争：</strong>即便有 LBO 和挤出合并，一旦有人出价暴露了肥肉，其他竞争者会蜂拥竞拍，最终把大部分协同价值再次送进目标股东口袋。</p>
        `
      }
    ],
    quickChecks: [
      {
        q: "美国并购法里程碑“露华浓规则（Revlon Duties）”的核心要求是什么？",
        options: [
          "禁止任何公司在遭遇敌意收购时设立毒丸计划",
          "一旦公司进入不可避免的出售阶段，董事会唯一义务是为股东争取最高出价，不得为保管理层职位偏袒出价更低的白衣骑士",
          "收购方持股达 5% 时必须强制发出全面要约",
          "禁止向高管发放金色降落伞补偿"
        ],
        answer: 1,
        explanation: "1985 年露华浓案中，董事会偏袒出价 <span class='cur'>$</span>57.25 的白衣骑士而拒绝出价 <span class='cur'>$</span>58 的佩雷曼，被特拉华州最高法院判违反忠实义务，由此确立 Revlon Duties。"
      },
      {
        q: "下列哪种反收购防御措施在宣告实施时，实证发现公司股价平均反而会上涨，且后续收购溢价往往更高？",
        options: ["毒丸计划", "分级分期董事会", "金色降落伞", "超级多数条款"],
        answer: 2,
        explanation: "金色降落伞给被解雇的高管丰厚补偿，消除了高管为了保饭碗而死扛拒售的代理冲突，反而让公司更容易卖出高溢价，因此宣告时股价平均上涨。"
      }
    ]
  },

  /* ==================== 第12讲 ==================== */
  {
    id: "l12",
    num: "12",
    shortTitle: "金融期权 + 青山镍劫",
    title: "第12讲 金融期权：平价关系、提前行权、二叉树/BSM定价与青山镍劫案例",
    teacher: "刘晓蕾 教授 · Ch.20–21 + 案例 12a《青山的镍劫》",
    priority: "核心精学 · 压轴计算必考",
    summary: "从零画懂看涨/看跌期权损益图，吃透买卖权平价关系、美式提前行权铁律、用期权视角重新理解公司股权与债权、一步/两步二叉树风险中性定价（含空白页答案），掌握 BSM 公式，并用《青山的镍劫》看透期货套保黑天鹅。",
    tags: ["Put-Call Parity", "提前行权铁律", "风险中性定价", "两期二叉树", "BSM模型", "青山镍劫案例"],
    labId: "lab-option",
    intuition: `
      <p><strong>零基础一句话分清期货与期权：</strong></p>
      <ul>
        <li><strong>期货/远期（Futures/Forward）：</strong>双向<strong>义务</strong>！到期必须按约定价买卖，涨跌都得认账（所以青山控股在期货做空，涨破天时面临无限爆仓亏损！）。</li>
        <li><strong>期权（Option）：</strong>单向<strong>权利</strong>！买方花一笔“保费（权利金）”买个选择权——<strong>有利就执行，不利就撕掉合约放弃！</strong>亏损封顶（最多亏权利金），收益却能随行情无限放大！</li>
      </ul>
    `,
    sections: [
      {
        id: "l12-s1",
        title: "一、期权基本概念、到期收益与买卖权平价关系（Put-Call Parity）",
        content: `
          <ul>
            <li><strong>看涨期权（Call）：</strong>买方有权按执行价 $K$ 买入标的，到期收益 $= \\max(0, S_T - K)$；<strong>看跌期权（Put）：</strong>买方有权按 $K$ 卖出标的，到期收益 $= \\max(0, K - S_T)$。</li>
            <li><strong>欧式 vs 美式：</strong>欧式（$c, p$）只能在到期日 $T$ 行权；美式（$C, P$）可在 $T$ 之前任何时刻行权 → 必有 $C \\ge c,\\; P \\ge p$。</li>
            <li><strong>实值 / 平值 / 虚值：</strong>立即执行收益 $>0$ 为<strong>价内/实值（ITM）</strong>，$=0$ 为<strong>平值（ATM）</strong>，若行权会亏钱（即收益为0）为<strong>价外/虚值（OTM）</strong>。<em>（速记：当 $K>S$ 时，Call 是价外 OTM，Put 是价内 ITM！）</em></li>
            <li><strong>内在价值 + 时间价值 = 期权价格：</strong>美式期权永不低于内在价值，因此美式期权<strong>绝不会有负的时间价值</strong>。</li>
          </ul>
          <div class="formula-box">
            <div class="formula-label">欧式期权买卖权平价关系（无股息 · 必背！）</div>
            <div class="formula-math cloze-target">$$S + p(S, K) = c(S, K) + PV(K)$$</div>
            <div class="formula-note">直觉证明：“买1股股票 + 买1份看跌期权”期末至少拿 $K$、涨超 $K$ 拿 $S_T$；“买1份看涨期权 + 买面值 $K$ 的无风险零息债”期末同样拿 $\\max(S_T, K)$！由一价定律，两者今日价格必须完全相等！</div>
          </div>
          <h3>影响期权价格的 6 大因素速查表</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>因素上升（其他不变）</th><th>看涨期权 (Call)</th><th>看跌期权 (Put)</th><th>直觉解释</th></tr></thead>
              <tbody>
                <tr><td>标的股价 $S$ ↑</td><td><strong>↑ 上升</strong></td><td><strong>↓ 下降</strong></td><td>股价越高，高价买权越值钱、低价卖权越没用</td></tr>
                <tr><td>执行价 $K$ ↑</td><td><strong>↓ 下降</strong></td><td><strong>↑ 上升</strong></td><td>买价越贵越吃亏，卖价越高越划算</td></tr>
                <tr><td>波动率 $\\sigma$ ↑</td><td><strong>↑ 上升</strong></td><td><strong>↑ 上升</strong></td><td><strong>期权大爱波动！</strong>跌了有0兜底、涨/跌大赚归自己</td></tr>
                <tr><td>到期时间 $T$ ↑（美式）</td><td><strong>↑ 上升</strong></td><td><strong>↑ 上升</strong></td><td>时间越长，选择权越多（欧式看跌极端深度实值时可能例外）</td></tr>
                <tr><td>无风险利率 $r_f$ ↑</td><td><strong>↑ 上升</strong></td><td><strong>↓ 下降</strong></td><td>利率高使 $PV(K)$ 变小：延迟付 $K$（Call）更赚，延迟收 $K$（Put）更亏</td></tr>
                <tr><td>现金股利 $Div$ ↑</td><td><strong>↓ 下降</strong></td><td><strong>↑ 上升</strong></td><td>分红除息压低股价 $S$，利空 Call、利好 Put</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "l12-s2",
        title: "二、提前行权铁律 & 期权视角看公司股权与债权（高频论述！）",
        content: `
          <div class="callout callout-exam">
            <div class="callout-title">🔥 期末必背铁律：美式期权要不要提前行权？</div>
            <ol>
              <li><strong>不分红股票的美式看涨期权：永远不要提前行权！因此 $C(S,K) = c(S,K)$。</strong><br/>
              证明：由平价关系 $c = (S - K) + [K - PV(K)] + p$。因为利息折扣 $dis(K) = K - PV(K) > 0$ 且 $p \\ge 0$，欧式看涨的时间价值恒为正，所以 $C \\ge c > S - K$！提前行权会白白损失两大价值：① <strong>损失 $K$ 的货币时间价值（晚付钱更好）</strong>；② <strong>放弃下跌保险（$p$ 的价值）</strong>。想变现直接卖掉期权比行权赚更多！</li>
              <li><strong>美式看跌期权：深度实值时应当提前行权！因此 $P(S,K) \\ge p(S,K)$。</strong><br/>
              证明：$p = (K - S) - dis(K) + c$。当股价暴跌（$p$ 深度实值、$c \\approx 0$）时，欧式看跌时间价值 $-dis(K) + c < 0$！此时不如<strong>立刻行权把现金 $K$ 拿到手去赚无风险利息</strong>！<em>（注：这也是第13讲 Airbus 美式放弃期权比欧式更值钱的根本原因！）</em></li>
            </ol>
          </div>
          <h3>用期权重新看懂公司财务（联动第7讲！）</h3>
          <ul>
            <li><strong>股权 = 公司资产的看涨期权（行权价 $K =$ 到期应还债务总额）：</strong>到期资产 $> K$ 时股东还债拿走剩余 $V-K$；资产 $< K$ 时股东申请破产拿 0。<strong>瞬间解释资产替代问题：</strong>因为股权是看涨期权，<strong>波动率 $\\sigma$ 越大股权越值钱</strong>，所以财务困境时股东拼命想拿债权人的钱去赌高风险项目！</li>
            <li><strong>风险债务 = 两种等价拆解：</strong>① 持有公司资产 + 卖给股东一份看涨期权（$S - c(K)$）；② 持有无风险债券 + <strong>卖给股东一份看跌期权（$PV(K) - p(K)$）</strong>（信用利差本质就是债权人卖给股东“违约甩锅权”收的期权费！）。</li>
          </ul>
        `
      },
      {
        id: "l12-s3",
        title: "三、二叉树定价模型（复制组合 → 风险中性）与 BSM 公式",
        content: `
          <h3>1. 复制组合法与风险中性定价（核心计算！）</h3>
          <p>设当前股价 $S$，下一期上涨为 $S_u = uS$（期权收益 $c_u$）或下跌为 $S_d = dS$（期权收益 $c_d$），无风险利率 $r_f$。用 $\\Delta$ 股股票 + $B$ 元无风险债精确复制期权到期收益，由一价定律即得：</p>
          <div class="formula-box">
            <div class="formula-label">一期二叉树复制公式 & 风险中性定价公式（必背！）</div>
            <div class="formula-math cloze-target">$$\\Delta = \\frac{c_u - c_d}{S(u - d)}, \\quad B = \\frac{c_d u - c_u d}{(1+r_f)(u-d)} \\implies c = \\frac{1}{1+r_f}\\left[\\pi^* c_u + (1-\\pi^*) c_d\\right], \\quad \\pi^* = \\frac{1+r_f - d}{u - d}$$</div>
            <div class="formula-note">看跌期权公式完全一样，只需把 $c_u, c_d$ 换成 $p_u, p_d$！多期二叉树从<strong>最后一期（到期日）倒推（Backward Induction）</strong>回到 $t=0$ 即可。</div>
          </div>
          <div class="callout callout-warn">
            <div class="callout-title">⚠️ 教授课堂灵魂发问（第54页）：股票真实上涨概率 $\\pi$（如80%）去哪了？</div>
            <p><strong>答案：真实概率 $\\pi$ 根本不进入期权定价公式！</strong>因为期权完全可以由“股票 + 无风险债”无套利复制出来，而<strong>当前股价 $S$ 里面已经包含了市场对真实上涨概率和风险偏好的全部定价！</strong>只要 $S$ 给定，无套利机制就唯一锁死了期权价格，与你主观猜涨跌概率无关。</p>
          </div>
          <h3>2. Black-Scholes-Merton (BSM) 公式（当二叉树期数 $N \\to \\infty$）</h3>
          <div class="formula-box">
            <div class="formula-label">BSM 欧式期权定价公式（无股息）</div>
            <div class="formula-math cloze-target">$$c = S N(d_1) - PV(K) N(d_2) \\qquad p = PV(K) N(-d_2) - S N(-d_1)$$</div>
            <div class="formula-math cloze-target">$$d_1 = \\frac{\\ln[S / PV(K)]}{\\sigma\\sqrt{T}} + \\frac{1}{2}\\sigma\\sqrt{T}, \\qquad d_2 = d_1 - \\sigma\\sqrt{T}, \\qquad PV(K) = K e^{-rT}$$</div>
            <div class="formula-note">金融直觉：$N(d_1) = \\Delta$ 是复制看涨期权需要买入的股票份数；借入资金为 $PV(K)N(d_2)$；$N(d_2)$ 是风险中性世界中到期行权的概率！</div>
          </div>
        `,
        examples: [
          {
            title: "课件空白答案精解 · 第12讲 P64–65：两期二叉树欧式看涨期权",
            problem: "欧式看涨期权 2 期到期，当前股价 S0 = 74.07，执行价 K = 90，u = 1.35，d = 0.45，每期无风险利率 rf = 5%。求期权当前价值 c0！（课件第65页留白）",
            solution: `
              <p><strong>步骤 1（算风险中性概率 $\\pi^*$）：</strong>$\\pi^* = \\frac{1 + 0.05 - 0.45}{1.35 - 0.45} = \\frac{0.60}{0.90} = \\mathbf{2/3}$（约 0.6667），$1 - \\pi^* = \\mathbf{1/3}$。</p>
              <p><strong>步骤 2（画出股价树与 $t=2$ 到期收益）：</strong></p>
              <ul>
                <li>$t=1$：$S_u = 74.07 \\times 1.35 = 100$；$S_d = 74.07 \\times 0.45 = 33.33$。</li>
                <li>$t=2$：$S_{uu} = 135 \\Rightarrow c_{uu} = \\max(0, 135-90) = \\mathbf{45}$；$S_{ud} = 45 \\Rightarrow c_{ud} = \\mathbf{0}$；$S_{dd} = 15 \\Rightarrow c_{dd} = \\mathbf{0}$。</li>
              </ul>
              <p><strong>步骤 3（从 $t=2$ 倒推到 $t=1$）：</strong></p>
              <ul>
                <li>$c_u = \\frac{(2/3)\\times 45 + (1/3)\\times 0}{1.05} = \\frac{30}{1.05} = \\mathbf{28.57}$；</li>
                <li>$c_d = \\frac{(2/3)\\times 0 + (1/3)\\times 0}{1.05} = \\mathbf{0}$。</li>
              </ul>
              <p><strong>步骤 4（从 $t=1$ 倒推到 $t=0$）：</strong></p>
              <p>$$c_0 = \\frac{(2/3) \\times 28.57 + (1/3) \\times 0}{1.05} = \\frac{19.048}{1.05} = \\mathbf{18.14}$$</p>
            `
          }
        ]
      },
      {
        id: "l12-s4",
        title: "四、案例 12a 精读：《青山的镍劫》——期货套期保值黑天鹅",
        content: `
          <p><strong>事件回放：</strong>2022 年 3 月俄乌冲突爆发，俄罗斯是 LME 电解镍交割重要来源国。3 月 4–8 日，LME 伦镍期货仅 3 个交易日从 2.5 万美元/吨飙破 <strong>10 万美元/吨</strong>（两日暴涨 250%），“中国镍王”青山控股因持有约 <strong>20 万吨空单</strong>（其中 17 万吨在场外 OTC）一度面临 60 亿至 160 亿美元账面巨亏，后 LME 罕见宣布作废 3 月 8 日交易并暂停交易一周。</p>
          <h3>为什么本来用来“避险”的套期保值，反而引爆了核弹？（考试案例分析四大核心维度！）</h3>
          <ol>
            <li><strong>标的物错配（交割风险 / 基差风险）：</strong>青山在印尼产的是含镍约 80% 的<strong>高冰镍</strong>，而 LME 标准交割品是纯度 ≥99.8% 的<strong>电解镍</strong>！平时价格高度相关可交叉套保，但在极端流动性危机中相关性失效、高冰镍根本交不进仓库，沦为被多头精准狙击的软肋。</li>
            <li><strong>头寸规模过大 + OTC 场外隐蔽风险：</strong>20 万吨空单远超 LME 全市场区区 7.48 万吨的极低库存（未平仓合约高达 130 万吨），给了多头绝佳逼空条件；且 17 万吨在缺乏监控的 OTC 市场，风险集聚无人预警。</li>
            <li><strong>交易所风控制度缺陷（LME vs 上期所对比 · 必看！）：</strong>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>风控制度（事发前）</th><th>伦敦金属交易所 (LME)</th><th>上海期货交易所 (SHFE)</th></tr></thead>
                  <tbody>
                    <tr><td>涨跌停板</td><td><strong>无</strong>（单日暴涨超 110%！）</td><td><strong>有</strong>（扩板 12%→15%→17%，有效缓冲恐慌）</td></tr>
                    <tr><td>持仓限额</td><td><strong>无</strong></td><td><strong>有</strong>（限制单一客户过度集中）</td></tr>
                    <tr><td>结算制度</td><td><strong>到期日结算</strong>（平时不兑现，风险累积，但仍需补保证金）</td><td><strong>每日无负债结算</strong>（当日盯市清风险）</td></tr>
                    <tr><td>场外 OTC 监管</td><td>几乎无监管（事后才补建超100手日报告制）</td><td>集中透明监管</td></tr>
                  </tbody>
                </table>
              </div>
            </li>
            <li><strong>危机化解与企业风控启示：</strong>青山通过与期货银团签<strong>静默协议</strong>（暂不强平、不追加保证金，获取流动性授信）+ 用高冰镍与国内企业<strong>换取纯镍豆仓单</strong>完成交割/展期，扛过了流动性绝境。<strong>启示：</strong>套保头寸须严控规模与流动性缓冲、警惕交叉套保交割错配、避免把“套期保值”做成“方向性豪赌”（对比历史同类教训：1996 住友期铜、1997 株冶伦锌超产卖空、2005 国储铜）。</li>
          </ol>
        `
      }
    ],
    quickChecks: [
      {
        q: "对于一只不支付股息的股票，其美式看涨期权 C 与欧式看涨期权 c 的价值关系，以及美式看跌期权 P 与欧式看跌期权 p 的价值关系分别是？",
        options: [
          "C > c 且 P > p",
          "C = c 且 P ≥ p（深度实值时 P > p）",
          "C ≥ c 且 P = p",
          "C = c 且 P = p"
        ],
        answer: 1,
        explanation: "不付股息的美式看涨期权永远不该提前行权（提前行权损失 K 的时间价值与下跌保护），故 C = c；但深度实值的美式看跌期权提前行权可早拿 K 赚利息，故 P ≥ p。"
      }
    ]
  },

  /* ==================== 第13讲 ==================== */
  {
    id: "l13",
    num: "13",
    shortTitle: "实物期权",
    title: "第13讲 实物期权：扩张/放弃/等待期权与决策树（含全留白题精解）",
    teacher: "刘晓蕾 教授 · Ch.22",
    priority: "核心精学 · 压轴大题重灾区",
    summary: "传统静态 NPV 忽略了管理层“看情况再决定”的灵活性！本讲彻底打通实物期权与金融期权的变量映射，逐一补全课件第12-13页（家庭机器人扩张期权）和第16/18页（Airbus欧式vs美式放弃期权）的留白大题答案，并掌握等待期权与决策树。",
    tags: ["扩张期权(Call)", "放弃期权(Put)", "等待期权(含股利)", "Airbus留白精解", "FR机器人精解", "决策树"],
    labId: "lab-real-option",
    intuition: `
      <p><strong>零基础一句话破题：</strong>传统 NPV 假设“现在决定投就得一条道走到黑，不管未来市场好不好”。但现实中，老板是有脑子的！</p>
      <ul>
        <li>看到苗头不对可以<strong>中途止损卖掉项目</strong> → <strong>放弃期权（看跌期权 Put）</strong>；</li>
        <li>第一代产品试水卖爆了，再追加投资上第二代 → <strong>扩张期权（看涨期权 Call）</strong>；</li>
        <li>现在拿不准，先等一年看清楚行情再决定开不开店 → <strong>等待/延迟期权（看涨期权 Call）</strong>。</li>
      </ul>
      <p><strong>核心公式：</strong><strong>项目真实总价值 = 传统静态 NPV + 隐含实物期权的价值</strong>。这就是为什么许多静态 NPV 为负的研发/先导项目，加上实物期权后反而应该立刻上马！</p>
    `,
    sections: [
      {
        id: "l13-s1",
        title: "一、实物期权与金融期权的精准映射 & 参数公式",
        content: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>金融期权变量</th><th>对应实物期权含义（以看涨期权为例）</th><th>常见易错点提醒</th></tr></thead>
              <tbody>
                <tr><td>标的现价 $S$</td><td>项目未来现金流的当前现值（传统 DCF 算出）</td><td>若有等待期间损失的现金流（机会成本），类比股利需扣除：$S^x = S - PV(\\text{Div})$</td></tr>
                <tr><td>执行价 $K$</td><td>未来实施扩张/投资所需的资本支出（或放弃期权的转售回收价）</td><td>用<strong>无风险利率 $r_f$</strong> 算 $PV(K)$</td></tr>
                <tr><td>到期期限 $T$</td><td>可以推迟/保留决策的最长时间</td><td>如专利有效期、合同截止期</td></tr>
                <tr><td>波动率 $\\sigma$</td><td>标的资产价值回报的年化标准差（借可比大宗商品/科技股估计）</td><td>波动率按时间平方根缩放：$\\sigma_{\\text{年}} = \\sigma_{\\text{月}}\\sqrt{12}$</td></tr>
                <tr><td>二叉树涨跌系数</td><td>$u = e^{\\sigma\\sqrt{\\Delta t}},\\; d = 1/u$</td><td>每步长 $\\Delta t$ 年（如1个月则 $\\Delta t = 1/12$）</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>应用 BSM 的注意事项：</strong>BSM 只能算欧式期权，而许多实物期权可随时执行（美式）。用 BSM 至少能给出价值下界；若要精确处理<strong>美式放弃期权</strong>或<strong>有等待成本的美式等待期权</strong>，必须用<strong>二叉树模型</strong>在每个节点比较 $\\max(\\text{立即行权价值},\\; \\text{继续持有价值})$！</p>
        `
      },
      {
        id: "l13-s2",
        title: "二、课堂留白压轴大题 1：家庭机器人 FR I / FR II 扩张期权（P7–13）",
        content: `
          <p>这是一个极其经典的“先亏钱拿门票、换未来大机会”案例：只有今天做第一代机器人（FR I），3年后才有资格做第二代（FR II）。传统计算下 FR I 的 $NPV = -\\$46\\text{m}$，FR II 静态 $NPV = -\\$54\\text{m}$，看似双双血亏。但 3 年后你可以<strong>看市场好才投 FR II，不好就不投</strong>——这就等价于一份 <strong>3 年期欧式看涨期权</strong>！</p>
        `,
        examples: [
          {
            title: "课件 P12–13 留白完整精解：是否进入 FR I 市场？",
            problem: "FR I 静态 NPV = -46m。FR II 可在 t=3 时决定是否投入 CapEx = 900m，届时（t=3）FR II 未来现金流（t=4..8）按20%资本成本折到 t=3 的现值为 807m（故静态 NPV = (-900+807)/1.2³ = -54m）。FR 市场年波动率 σ = 35%，无风险/借款利率 r = 10%，T = 3年。应当进入 FR I 吗？",
            solution: `
              <p><strong>步骤 1（准确提取 5 个期权参数 · 最关键一步！）：</strong></p>
              <ul>
                <li><strong>标的资产今日现值 $S$：</strong>t=3 时项目流入现值 807m，按项目资本成本 20% 折回 t=0 → $S = \\frac{807}{1.2^3} = \\mathbf{\\$467.01\\text{m}}$！</li>
                <li><strong>执行价 $K$：</strong>t=3 时需投入的资本开支 $= \\mathbf{\\$900\\text{m}}$；</li>
                <li><strong>期限 $T = 3$ 年，波动率 $\\sigma = 0.35$，无风险利率 $r = 10\\%$。</strong></li>
              </ul>
              <p><strong>步骤 2（计算 $PV(K)$ 与 BSM 定价）：</strong></p>
              <ul>
                <li><em>按课件 Ch.22 离散复利写法（同 P25）：</em>$PV(K) = \\frac{900}{1.10^3} = \\$676.18\\text{m}$；$\\sigma\\sqrt{T} = 0.35\\sqrt{3} = 0.6062$；</li>
                <li>$d_1 = \\frac{\\ln(467.01 / 676.18)}{0.6062} + \\frac{0.6062}{2} = -0.6105 + 0.3031 = \\mathbf{-0.3074} \\implies N(d_1) = \\mathbf{0.3793}$；</li>
                <li>$d_2 = -0.3074 - 0.6062 = \\mathbf{-0.9136} \\implies N(d_2) = \\mathbf{0.1805}$；</li>
                <li>扩张期权价值 $C = 467.01 \\times 0.3793 - 676.18 \\times 0.1805 = 177.14 - 122.05 = \\mathbf{\\$55.10\\text{m}}$！<br/>
                <em>（注：若用连续复利 $PV(K)=900e^{-0.3}=666.74$，则 $C = \\$56.83\\text{m}$；若用 3 期二叉树 $u=e^{0.35}=1.4191$，则 $C = \\$55.32\\text{m}$ —— 三种算法结论完全一致！）</em></li>
              </ul>
              <p><strong>步骤 3（最终决策）：</strong>项目含权总价值 $= -46 + 55.10 = \\mathbf{+\\$9.10\\text{m} > 0}$（连续复利为 $+\\$10.83\\text{m}$）→ <strong>应当立即进入 FR I 市场！</strong></p>
            `
          }
        ]
      },
      {
        id: "l13-s3",
        title: "三、课堂留白压轴大题 2：Airbus & Lear 放弃期权（欧式 vs 美式反转！）",
        content: `
          <p>这道题是整门课<strong>把第12讲和第13讲融会贯通的封神题</strong>：传统 NPV 为负 → 加上欧式放弃期权依然为负 → 改成<strong>美式放弃期权（允许第1年末提前行权）后，总 NPV 神奇翻正！</strong></p>
        `,
        examples: [
          {
            title: "课件 P14–18 留白完整精解：Airbus 放弃期权（欧式 vs 美式）",
            problem: "Airbus 出资 53.5m 建联营企业，传统 DCF 现值 S0 = 50m（静态 NPV = -3.5m）。Lear 给出兜底条款：可以 K = 49m 买回 Airbus 的股份。2 年期二叉树，每年 u = 1.25（+25%）、d = 0.80（-20%），rf = 5%。(1) 若仅限第2年末行权（欧式），Airbus 应接受吗？(2) 若第1年末或第2年末均可退股（美式），答案如何改变？",
            solution: `
              <p><strong>步骤 1（构建资产价值二叉树与风险中性概率）：</strong></p>
              <ul>
                <li>风险中性概率 $\\pi^* = \\frac{1.05 - 0.80}{1.25 - 0.80} = \\frac{0.25}{0.45} = \\mathbf{5/9} \\approx 0.5556$，$1 - \\pi^* = \\mathbf{4/9} \\approx 0.4444$。</li>
                <li>$t=0$：$50$；$t=1$：$S_u = 62.5,\\; S_d = 40$；$t=2$：$S_{uu} = 78.125,\\; S_{ud} = 50,\\; S_{dd} = 32$。</li>
                <li>$t=2$ 放弃期权（看跌期权 $K=49$）到期收益：$P_{uu} = 0$，$P_{ud} = 0$，$P_{dd} = \\max(0, 49 - 32) = \\mathbf{17}$。</li>
              </ul>
              <p><strong>步骤 2（欧式放弃期权——仅能在 $t=2$ 行权）：</strong></p>
              <ul>
                <li>$t=1$：$P_u = 0$；$P_d = \\frac{(5/9)\\times 0 + (4/9)\\times 17}{1.05} = \\mathbf{\\$7.196\\text{m}}$。</li>
                <li>$t=0$：$P_0^{\\text{欧}} = \\frac{(5/9)\\times 0 + (4/9)\\times 7.196}{1.05} = \\mathbf{\\$3.046\\text{m}}$。</li>
                <li>欧式总 NPV $= -3.5 + 3.046 = \\mathbf{-\\$0.454\\text{m} < 0}$ → <strong>仍然拒绝！</strong></li>
              </ul>
              <p><strong>步骤 3（美式放弃期权——可在 $t=1$ 提前行权！）：</strong></p>
              <ul>
                <li>在 $t=1$ 下跌节点（$S_d = 40$）：<strong>立即行权放弃可得 $49 - 40 = \\mathbf{\\$9.00\\text{m}}$</strong>，远高于继续持有的 <span class='cur'>$</span>7.196m！因此理性决策是<strong>在第 1 年末果断提前放弃</strong>，该节点价值跃升为 $P_d^{\\text{美}} = \\mathbf{9.00}$！（上涨节点 $P_u^{\\text{美}} = \\max(49-62.5, 0) = 0$）。</li>
                <li>倒推回 $t=0$：$P_0^{\\text{美}} = \\frac{(5/9)\\times 0 + (4/9)\\times 9.00}{1.05} = \\frac{4}{1.05} = \\mathbf{\\$3.810\\text{m}}$！</li>
                <li>美式总 NPV $= -3.5 + 3.810 = \\mathbf{+\\$0.310\\text{m} > 0}$ → <strong>反转！Airbus 应当接受该联营项目！</strong></li>
              </ul>
            `
          }
        ]
      },
      {
        id: "l13-s4",
        title: "四、等待期权（专利 & 电动车经销店）、决策树与五大核心启示",
        content: `
          <h3>1. 两个经典等待期权案例速览</h3>
          <ul>
            <li><strong>Biogen 药品专利（Avonex，无等待成本）：</strong>$S=\\$3.422\\text{B}$，$K=\\$2.875\\text{B}$，$T=17$ 年，$r=6.7\\%$，$\\sigma^2=0.224$。立即开发 NPV $= 3422 - 2875 = \\$547\\text{m}$；用 BSM 算 17 年等待期权价值 $= \\mathbf{\\$2902\\text{m}} \\gg \\$547\\text{m}$ → <strong>应该等待！</strong></li>
            <li><strong>电动车经销店（含等待机会成本 = 股利！）：</strong>建店成本 $K=\\$5\\text{m}$，立即开业未来永续现金流现值 $S = 0.6/(12\\%-2\\%) = \\$6\\text{m}$（立即 NPV $= \\$1\\text{m}$）。若推迟 1 年开店，会白白损失第 1 年 0.6m 现金流（就像股票除息！）：
              <ul>
                <li>扣除“股利”后的标的价值 $S^x = 6 - \\frac{0.6}{1.12} = \\mathbf{\\$5.46\\text{m}}$；$PV(K) = \\frac{5}{1.05} = \\mathbf{\\$4.76\\text{m}}$；</li>
                <li>$\\sigma=40\\%, T=1$ 代入 BSM 得 $d_1=0.543, d_2=0.143$ → 等待期权价值 $C = 5.46(0.706) - 4.76(0.557) = \\mathbf{\\$1.20\\text{m}} > \\$1.00\\text{m}$ → <strong>值得等一年！</strong></li>
              </ul>
            </li>
          </ul>
          <h3>2. 决策树分析（梅根旧物交换会）</h3>
          <ul>
            <li><strong>节点约定：</strong>课件注明<strong>决策节点</strong>（可自主选择，代表实物期权）与<strong>信息/事件节点</strong>（如天气晴雨等外生不确定性）。</li>
            <li>摊位费 <span class='cur'>$</span>500 提前交。无论晴雨都去，期望收入 $= 0.75(1500) + 0.25(-100) = \\$1100$；若<strong>先看天气再决定</strong>（雨天在家不亏那 <span class='cur'>$</span>100），期望收入 $= 0.75(1500) + 0.25(0) = \\$1125$ → <strong>延迟决策的实物期权价值 $= 1125 - 1100 = \\mathbf{\\$25}$！</strong></li>
          </ul>
          <div class="callout callout-tip">
            <div class="callout-title">💡 实物期权五大核心管理启示（简答题背诵模板）</div>
            <ol>
              <li><strong>价外实物期权也有价值：</strong>当前静态 NPV 为负的项目，若未来可能翻正，今天仍有正价值。</li>
              <li><strong>价内实物期权不必立即行权：</strong>只有当“立即投资的 NPV”大于“等待期权的价值”时才该立刻投（即要求 NPV 远大于 0）。</li>
              <li><strong>等待是有价值的：</strong>不确定性（波动率）越高，等待越值钱；但等待成本（相当于股利）越大，推迟吸引力越小。</li>
              <li><strong>尽可能推迟不可逆资本承诺：</strong>过早砸钱等于白白烧毁了选择权。</li>
              <li><strong>动态重估创造价值：</strong>持续审视推迟、扩张、放弃、转换等期权机会。</li>
            </ol>
          </div>
        `
      }
    ],
    quickChecks: [
      {
        q: "在电动车经销店等待期权案例中，推迟一年开业所损失的第一年 60 万自由现金流，在 Black-Scholes 模型中应当如何处理？",
        options: [
          "加到执行价格 K 上",
          "视为标的资产支付的股利，按项目资本成本折现后从当前标的现值 S 中扣除（Sx = S - PV(Div)）",
          "直接从无风险利率 rf 中减去",
          "忽略不计，因为推迟后不会发生"
        ],
        answer: 1,
        explanation: "推迟投资错失的当期现金流正是等待的机会成本，等价于股票在期权到期前发放的现金股利（期权持有人拿不到），因此要从 S 中减去 PV(Div)。"
      }
    ]
  }
);
