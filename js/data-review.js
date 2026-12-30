/* ============================================================
   全课程总复习数据：第1–6讲（含2a）精华复习 + 全1–13讲公式总表
   + 20张高频考点/易错避坑闪卡 + 3天考前冲刺计划
   ============================================================ */
window.CF_DATA = window.CF_DATA || {};

window.CF_DATA.reviewLectures = [
  {
    id: "l1",
    num: "01",
    shortTitle: "公司金融导论",
    title: "第1讲 公司金融导论：企业目标、金融系统与创新模式",
    teacher: "徐信忠 教授",
    priority: "考前总复习 · 基础框架",
    summary: "金融学定义（稀缺资源跨期配置）、企业组织形式与有限责任、股东财富最大化 vs 利益相关者、直接融资（市场主导·美）vs 间接融资（银行主导·德日）对创新模式的影响。",
    tags: ["跨期配置", "有限责任", "股东财富最大化", "市场主导vs银行主导"],
    intuition: `
      <p><strong>复习抓核心：</strong>金融学就是研究如何在<strong>时间（跨期）与不确定性（风险）</strong>下配置稀缺资源。公司金融围绕三大决策展开：<strong>投资决策（创造价值，最核心！）</strong>、<strong>融资决策（等值交换为主）</strong>、<strong>流动性/现金管理</strong>。</p>
    `,
    sections: [
      {
        id: "l1-s1",
        title: "核心考点速览",
        content: `
          <ul>
            <li><strong>现代金融四大理论基石：</strong>资产组合与定价（CAPM）、资本结构与股利政策（MM）、市场有效理论（EMH）、期权定价理论（BSM）（及行为金融挑战）。</li>
            <li><strong>企业组织形式对比：</strong>独资/合伙制（无限责任、只交个税、转让难）vs <strong>股份有限公司</strong>（<strong>有限责任</strong>、所有权与控制权分离、易转让、面临公司税与股利个税双重征税）。</li>
            <li><strong>公司的目标：</strong>经典目标是<strong>股东财富最大化</strong>（而非短期会计利润最大化！），但长期可持续的股东价值必须兼顾员工、客户、社会等利益相关者（波音 737 Max 等教训）。</li>
            <li><strong>金融系统五大职能：</strong>跨期跨空间转移资本、管理风险（衍生品）、清算支付、聚集资源分割股份、<strong>提供信息与价格发现</strong>。</li>
            <li><strong>金融体系与创新模式（徐教授特色重点！）：</strong>
              <ul>
                <li><strong>美国（市场主导 / 直接融资）：</strong>强大 VC/PE + NASDAQ → 催生<strong>颠覆性创新</strong>（AI/互联网巨头），但市场短视可能导致成熟企业削减研发；核心优势是<strong>“科学 + 金融”</strong>。</li>
                <li><strong>德、日（银行主导 / 间接融资）：</strong>主银行持股、交叉持股 → 提供<strong>长期耐心资本</strong>，擅长高端制造的<strong>连续性创新</strong>与隐形冠军。</li>
              </ul>
            </li>
          </ul>
        `
      }
    ]
  },
  {
    id: "l2",
    num: "02",
    shortTitle: "货币时间价值、债券与货币政策",
    title: "第2讲（含2a）货币时间价值、债券估值、久期与中国货币政策框架",
    teacher: "徐信忠 教授",
    priority: "考前总复习 · 必考计算",
    summary: "复利与贴现、年金/永续年金/增长年金、APR 与 EAR 转换、零息债与息票债估值、YTM、利率风险与麦考利久期、收益率曲线与远期利率，以及中国央行“4+2”货币政策与 MPA 双支柱框架。",
    tags: ["PV/FV与年金", "APR vs EAR", "YTM与债券定价", "久期Duration", "即期/远期利率", "中国货币政策"],
    intuition: `
      <p><strong>复习抓核心：</strong>① 只有<strong>同一时点</strong>的现金流才能相加减！② <strong>利率涨，债券跌</strong>；期限越长、票息越低，久期越大、对利率越敏感！③ 货币时间价值公式是全课程所有估值（股票、NPV、税盾、期权 $PV(K)$）的底座。</p>
    `,
    sections: [
      {
        id: "l2-s1",
        title: "一、货币时间价值与利率换算（必背公式）",
        content: `
          <div class="formula-box">
            <div class="formula-label">年金、永续年金与 APR ↔ EAR 转换</div>
            <div class="formula-math cloze-target">$$PV_{\\text{永续}} = \\frac{C}{r}, \\quad PV_{\\text{增长永续}} = \\frac{C_1}{r - g}, \\quad PV_{\\text{年金}} = \\frac{C}{r}\\left[1 - \\frac{1}{(1+r)^N}\\right]$$</div>
            <div class="formula-math cloze-target">$$PV_{\\text{增长年金}} = \\frac{C_1}{r - g}\\left[1 - \\left(\\frac{1+g}{1+r}\\right)^N\\right], \\qquad 1 + EAR = \\left(1 + \\frac{APR}{k}\\right)^k$$</div>
            <div class="formula-note">连续复利时 $1 + EAR = e^{APR}$；费雪效应（名义利率 $R$、实际利率 $r$、通胀率 $i$）：$1 + R = (1+r)(1+i) \\approx r + i$。</div>
          </div>
        `
      },
      {
        id: "l2-s2",
        title: "二、债券估值、久期与利率期限结构",
        content: `
          <ul>
            <li><strong>零息债价格与 YTM：</strong>$P = \\frac{FV}{(1+YTM_n)^n} \\implies YTM_n = (FV/P)^{1/n} - 1$。</li>
            <li><strong>息票债平/折/溢价铁律：</strong>票面利率 $>$ YTM → <strong>溢价债</strong>；票面利率 $=$ YTM → <strong>平价债</strong>；票面利率 $<$ YTM → <strong>折价债</strong>。</li>
            <li><strong>久期（Duration）：</strong>现金流现值权重加权的平均回收时间，$D = \\sum t \\cdot \\frac{PV(C_t)}{P}$。修正久期 $D^* = \\frac{D}{1+y}$，价格变动近似 $\\frac{\\Delta P}{P} \\approx -D^* \\Delta y$。<strong>零息债的久期就等于其到期期限！</strong></li>
            <li><strong>即期利率 $r_n$ 与远期利率 $f_n$：</strong>$(1 + r_n)^n = (1 + r_{n-1})^{n-1}(1 + f_n)$。期望未来即期利率 $=$ 远期利率 $-$ 风险溢价（因此正常收益率曲线向上倾斜；倒挂常预示经济衰退）。</li>
          </ul>
          <h3>附：第 2a 讲《中国货币政策框架》要点</h3>
          <ul>
            <li><strong>“4+2”多目标制：</strong>4大年度目标（物价稳定、经济增长、促进就业、国际收支大体平衡）+ 2大转轨动态目标（金融改革开放、发展金融市场）。</li>
            <li><strong>转型主线：</strong>从数量调控（M2/社融、法定存款准备金率）转向<strong>价格调控</strong>（以 <strong>7天逆回购利率</strong>为主要短期政策利率，LPR改革挂钩市场利率）。</li>
            <li><strong>“双支柱”调控框架：</strong><strong>货币政策</strong>管币值稳定与经济增长 + <strong>宏观审慎政策（MPA，7方面14指标）</strong>防系统性金融风险与顺周期波动。</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "l3",
    num: "03",
    shortTitle: "股票估值",
    title: "第3讲 股票估值：股利贴现（DDM）、DCF 与可比公司乘数法",
    teacher: "徐信忠 教授",
    priority: "考前总复习 · 必考计算",
    summary: "股利收益率与资本利得率、Gordon 固定增长模型与两阶段增长、留存收益与可持续增长率 g = b × ROE、市盈率 P/E 的驱动因素、企业自由现金流估值（EV → 股权价值）与相对估值法。",
    tags: ["Gordon增长模型", "g = b×ROE", "多阶段DDM", "EV→股权价值", "可比乘数法"],
    intuition: `
      <p><strong>复习抓核心：</strong>股票值多少钱？两大门派：① <strong>绝对估值法</strong>（把未来能分到的股利 DDM 或公司自由现金流 FCF 全部折现回来）；② <strong>相对估值法</strong>（找同行业可比公司，按 P/E、P/B、EV/Sales 乘数“看邻居卖多少钱”）。</p>
    `,
    sections: [
      {
        id: "l3-s1",
        title: "核心估值公式与必考易错点",
        content: `
          <div class="formula-box">
            <div class="formula-label">股票估值三大核心公式</div>
            <div class="formula-math cloze-target">$$P_0 = \\frac{D_1}{r_E - g}, \\qquad g = \\text{留存比率 } b \\times \\text{新投资回报率 } ROE$$</div>
            <div class="formula-math cloze-target">$$\\text{股权总价值 } E = \\text{企业价值 } EV - \\text{债务 } D + \\text{现金 } Cash, \\qquad P_0 = \\frac{E}{\\text{总股本}}$$</div>
            <div class="formula-note">易错点：① Gordon 模型分子必须是<strong>下一期股利 $D_1 = D_0(1+g)$</strong>！② <strong>只有当新投资 $ROE > r_E$ 时，留存利润不发股利才能提高股价</strong>；若 $ROE < r_E$，留存反而毁灭价值！③ 前期不发股利、第 $N$ 年起固定增长（如课件 HG 生物制药第4年起分红60%、$ROE=15\\%, g=0.4\\times 15\\%=6\\%$）：先算出 $P_3 = \\frac{D_4}{r-g}$，再把 $P_3$ 折现回 $t=0$（除 $(1+r)^3$，别多折或少折一期！）。</div>
          </div>
          <ul>
            <li><strong>总收益率拆解：</strong>$r_E = \\frac{D_1}{P_0}（股利收益率） + \\frac{P_1 - P_0}{P_0}（资本利得率）$。</li>
            <li><strong>可比公司法四维度可比性：</strong>业务性质（同行业）、企业规模、资本结构、所有权形式（上市 vs 非上市）。</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "l4",
    num: "04",
    shortTitle: "项目投资分析",
    title: "第4讲 项目投资分析：NPV、增量现金流、IRR陷阱与等价年金成本",
    teacher: "徐信忠 教授",
    priority: "考前总复习 · 必考计算+辨析",
    summary: "NPV 至上原则与经济租金来源、增量现金流计算（折旧税盾、NWC回收、机会成本、侵蚀/协同效应、忽略沉没成本）、IRR 五大缺陷、回收期缺陷、不同期限设备比较（EAC/ACC）与通胀一致性原则。",
    tags: ["NPV原则", "增量现金流", "折旧税盾", "IRR五大缺陷", "等价年金成本EAC", "名义vs实际"],
    intuition: `
      <p><strong>复习抓核心：</strong>① 永远只看<strong>税后增量现金流</strong>，不看会计利润！② 项目对比出现矛盾时，<strong>永远听 NPV 的</strong>（不同寿命周期的重复设备对比看<strong>等价年金成本 EAC</strong>）！③ <strong>名义现金流配名义折现率，实际现金流配实际折现率</strong>，绝不能混搭！</p>
    `,
    sections: [
      {
        id: "l4-s1",
        title: "一、增量现金流清单与避坑铁律",
        content: `
          <div class="formula-box">
            <div class="formula-label">项目自由现金流（无杠杆 FCF）标准算式</div>
            <div class="formula-math cloze-target">$$FCF = (Rev - Cost - Dep)(1 - \\tau_C) + Dep - CapEx - \\Delta NWC = (Rev - Cost)(1-\\tau_C) + \\tau_C \\cdot Dep - CapEx - \\Delta NWC$$</div>
            <div class="formula-note">注意：<strong>折旧税盾 $= \\tau_C \\cdot Dep$</strong> 是正现金流！项目结束时，先前投入的<strong>净营运资本（NWC）通常要全额回收</strong>（如 PC1000 案例第 7 年收回 +2.2）。</div>
          </div>
          <ul>
            <li><strong>必须计入：</strong>机会成本（如自有空厂房原本可出租）、副作用（侵蚀老产品销量扣减，互补协同加上）、营运资本变动与期末回收、设备残值税后净额。</li>
            <li><strong>必须忽略：</strong><strong>沉没成本</strong>（如 Lockheed L-1011 已花掉的 9 亿美元研发费，过去花掉的钱绝不影响“今天要不要继续投”！）、<strong>融资利息费用</strong>（已在折现率 WACC 中体现，避免重复计算！）。</li>
          </ul>
        `
      },
      {
        id: "l4-s2",
        title: "二、IRR 的五大缺陷 & 等价年金成本（EAC / ACC）",
        content: `
          <ul>
            <li><strong>IRR 五大缺陷（必背简答！）：</strong>① <strong>借贷颠倒</strong>（先流入后流出时应选 IRR 小于资本成本）；② <strong>多重 IRR 或无解</strong>（现金流正负号改变超过 1 次，如矿山闭坑复垦）；③ <strong>规模效应</strong>（互斥项目选大 NPV 而非高 IRR）；④ <strong>现金流时间分布差异</strong>（早回款 IRR 高但 NPV 可能更低）；⑤ <strong>忽视利率期限结构</strong>（各期折现率不同时无法与单一 IRR 比较）。</li>
            <li><strong>投资回收期缺陷：</strong>忽视货币时间价值 + 忽视回收期之后的现金流。</li>
            <li><strong>不同期限设备对比（EAC / ACC）：</strong>先把设备全寿命周期成本折成现值 $PV(\\text{成本})$，再除以对应年数的年金现值系数 $PVAF(r, N)$，选<strong>年均成本 EAC 最小</strong>的设备（或确定最佳设备重置周期，如课件第 44 页三年重置 ACC=-3.959 最优）。</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "l5",
    num: "05",
    shortTitle: "投资组合、CAPM 与 WACC/APV",
    title: "第5讲 投资组合、CAPM 模型与有杠杆公司估值（WACC & APV）",
    teacher: "刘晓蕾 教授 · Ch.11, Ch.18.2–18.3",
    priority: "考前总复习 · 核心基石",
    summary: "两资产组合方差与多元化分散原理、有效边界与卖空、夏普比率与切点组合、CML vs SML、CAPM 公式与 Beta 回归估计（特斯拉案例）、无杠杆/杠杆估值（WACC 与 APV 的衔接）。",
    tags: ["组合方差", "有效边界", "夏普比率", "CML vs SML", "CAPM与Beta", "WACC vs APV"],
    intuition: `
      <p><strong>复习抓核心：</strong>① <strong>风险分两类：</strong>非系统性风险（能靠分散投资免费消除，市场<strong>不给</strong>风险溢价）vs <strong>系统性风险（用 $\\beta$ 度量，消不掉，决定折现率！）</strong>。② 只要有风险资产+无风险资产，所有理性的投资者都应该只买<strong>切点组合（市场组合）+ 无风险资产</strong>的不同配比！</p>
    `,
    sections: [
      {
        id: "l5-s1",
        title: "核心公式与 CML vs SML 辨析（期末高频！）",
        content: `
          <div class="formula-box">
            <div class="formula-label">两资产组合方差、夏普比率、Beta 与 CAPM</div>
            <div class="formula-math cloze-target">$$\\text{Var}(R_p) = x_1^2\\sigma_1^2 + x_2^2\\sigma_2^2 + 2x_1x_2\rho_{12}\\sigma_1\\sigma_2 \\qquad \\text{Sharpe} = \\frac{E[R_p] - r_f}{SD(R_p)}$$</div>
            <div class="formula-math cloze-target">$$E[R_i] = r_f + \\beta_i\\left(E[R_M] - r_f\\right), \\qquad \\beta_i = \\frac{\\text{Cov}(R_i, R_M)}{\\text{Var}(R_M)} = \\frac{\\sigma_i \\cdot \rho_{i,M}}{\\sigma_M}, \\qquad \\beta_P = \\sum x_i \\beta_i$$</div>
            <div class="formula-note">只有当 $\\rho_{12} = +1$（完全正相关）时分散化才完全无效；$\\rho$ 越低，有效边界越向左弯曲，风险分散效果越强。</div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>维度</th><th>资本市场线（CML）</th><th>证券市场线（SML）</th></tr></thead>
              <tbody>
                <tr><td>横轴度量</td><td><strong>总风险（标准差 $\\sigma_p$）</strong></td><td><strong>系统风险（贝塔 $\\beta_i$）</strong></td></tr>
                <tr><td>斜率含义</td><td>市场组合的夏普比率 $\\frac{E[R_M]-r_f}{\\sigma_M}$</td><td>市场风险溢价 $E[R_M] - r_f$</td></tr>
                <tr><td>谁在线上？</td><td><strong>仅有效投资组合</strong>（无风险资产 + 市场组合）；个股因含可分散风险均在 CML 右下方</td><td><strong>所有资产与投资组合</strong>（无论个股还是组合）在均衡时都必须落在 SML 上！</td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>CAPM 三大假设：</strong>无摩擦且可按相同无风险利率借贷、只持有有效组合、同质预期。</li>
            <li><strong>实务估计股权成本三步走（特斯拉案例）：</strong>① 用过去 5 年月度收益做市场模型回归 $R_{it} = \\alpha_i + \\beta_i R_{Mt} + \\varepsilon_{it}$ 估 $\\hat{\\beta}$（或用行业组合降误差）；② 取当前 10 年期国债收益率作 $r_f$；③ 估市场风险溢价（如成熟市场 + 国家主权 CDS 信用利差）。</li>
            <li><strong>第 5 讲衔接第 7 讲的 WACC 与 APV：</strong>固定目标负债率优先用 WACC，固定债务额或有额外市场摩擦优先用 APV（详解见第7讲上）。</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "l6",
    num: "06",
    shortTitle: "市场有效性 EMH",
    title: "第6讲 市场有效性：三种有效市场、事件研究、市场异象与三因子模型",
    teacher: "刘晓蕾 教授 · Ch.9.5",
    priority: "考前总复习 · 必考概念+案例",
    summary: "信息聚合与股价反应、弱式/半强式/强式有效市场（及包含关系）、随机游走、技术分析 vs 基本面分析、Alpha 与事件研究（AR/CAR）、五大市场异象、Fama-French 三因子模型及对公司管理的启示。",
    tags: ["弱/半强/强式EMH", "随机游走", "AR与CAR事件研究", "五大市场异象", "FF三因子"],
    intuition: `
      <p><strong>复习抓核心：</strong>有效市场假说（EMH）并不是说“没人能赚大钱”，也不是说“股价永远预测准确”，而是说<strong>股价已经无偏地反映了所有可得信息，因此你无法靠这些信息稳定赚取经风险调整后的超额收益（$\\alpha > 0$）！</strong></p>
    `,
    sections: [
      {
        id: "l6-s1",
        title: "核心知识点与必考辨析",
        content: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>有效市场层级</th><th>股价已反映的信息</th><th>哪种策略失效？</th></tr></thead>
              <tbody>
                <tr><td><strong>弱式有效 (Weak)</strong></td><td>所有<strong>历史价量</strong>信息</td><td><strong>技术分析</strong>（看K线、均线）失效；股价服从<strong>随机游走</strong></td></tr>
                <tr><td><strong>半强式有效 (Semi-strong)</strong></td><td>所有<strong>公开信息</strong>（财报、新闻、历史价量）</td><td><strong>基本面分析</strong>与技术分析均失效</td></tr>
                <tr><td><strong>强式有效 (Strong)</strong></td><td><strong>全部信息</strong>（含未公开内幕信息）</td><td>连<strong>内幕交易</strong>也无法获超额利润（现实中监管禁止内幕交易，恰恰说明监管者认为市场<strong>不是强式有效</strong>！）</td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>包含关系：</strong>强式有效 $\\implies$ 半强式有效 $\\implies$ 弱式有效（反之不成立！）。</li>
            <li><strong>课堂经典辨析（P19）：</strong>“如果市场有效，就没有人能在10年内跑赢市场” → <strong>错误！</strong>有效市场下只是<em>事前期望超额收益为0</em>，就像很多人掷硬币，事后总有运气好连赢10年的幸存者！</li>
            <li><strong>超额收益 Alpha 与事件研究：</strong>$\\alpha = R_{\\text{实际}} - [r_f + \\beta(E[R_M]-r_f)]$；事件研究通过估计窗（如事件前120–250天）估正常收益模型，算事件窗内异常收益 $AR_{i\\tau} = R_{i\\tau} - E(R_{i\\tau})$ 并累加得 $CAR$ 检验市场是否半强式有效。</li>
            <li><strong>五大市场异象（CAPM无法解释的 $\\alpha$）：</strong>① <strong>盈余公告后漂移（PEAD）</strong>；② <strong>应计项目异象（Accrual，高应计次年跌）</strong>；③ <strong>规模效应（小盘股跑赢）</strong>；④ <strong>账面市值比效应（高 B/M 价值股跑赢）</strong>；⑤ <strong>动量效应（Momentum，过去6月赢家继续涨）</strong>。</li>
            <li><strong>Fama-French 三因子模型（1993）：</strong>
              <div class="formula-box">
                <div class="formula-math cloze-target">$$R_t - r_{ft} = \\alpha + b(R_{Mt} - r_{ft}) + s \\cdot SMB_t + h \\cdot HML_t + e_t$$</div>
                <div class="formula-note">在市场因子基础上加入规模因子 $SMB$（Small Minus Big）和价值因子 $HML$（High Minus Low B/M）。</div>
              </div>
            </li>
            <li><strong>对公司管理者的三大启示：</strong>① 别搞会计魔术（有效市场会识破）；② 专注能创造真实自由现金流的正 NPV 项目；③ 市场公平定价时，可放心发股融资支持好项目（金融服务实体经济）。</li>
          </ul>
        `
      }
    ]
  }
];

/* ============================================================
   全课程（第1–13讲）必背公式总表
   ============================================================ */
window.CF_DATA.formulas = [
  { group: "L2-4 基础估值", name: "永续年金 & 固定增长永续年金", math: "$$PV = \\frac{C}{r}, \\qquad PV = \\frac{C_1}{r - g}$$", note: "要求 $r > g$，分子必须是第 1 期现金流 $C_1$。" },
  { group: "L2-4 基础估值", name: "普通年金 & 固定增长年金现值", math: "$$PV = \\frac{C}{r}\\left[1 - \\frac{1}{(1+r)^N}\\right], \\qquad PV = \\frac{C_1}{r-g}\\left[1 - \\left(\\frac{1+g}{1+r}\\right)^N\\right]$$", note: "房贷、债券息票、有限期利息税盾通用。" },
  { group: "L2-4 基础估值", name: "APR 与 EAR 利率转换 & 费雪公式", math: "$$1 + EAR = \\left(1 + \\frac{APR}{k}\\right)^k, \\qquad 1 + R_{\\text{名义}} = (1 + r_{\\text{实际}})(1 + i)$$", note: "连续复利 $1+EAR = e^{APR}$；名义现金流配名义折现率。" },
  { group: "L2-4 基础估值", name: "麦考利久期 & 远期利率", math: "$$D = \\sum_{t=1}^N t \\cdot \\frac{PV(C_t)}{P}, \\qquad (1+r_n)^n = (1+r_{n-1})^{n-1}(1+f_n)$$", note: "价格变动 $\\Delta P/P \\approx -\\frac{D}{1+y}\\Delta y$；零息债 $D=N$。" },
  { group: "L2-4 基础估值", name: "Gordon 股票估值 & 可持续增长率", math: "$$P_0 = \\frac{D_1}{r_E - g}, \\qquad g = b \\times ROE, \\qquad E = EV - D + Cash$$", note: "当且仅当新投资 $ROE > r_E$ 时，留存利润创造价值。" },
  { group: "L2-4 基础估值", name: "无杠杆自由现金流 (FCF) & 等价年金成本", math: "$$FCF = EBIT(1-\\tau_C) + Dep - CapEx - \\Delta NWC, \\qquad EAC = \\frac{PV(\\text{成本})}{PVAF(r, N)}$$", note: "注意折旧税盾 $+\\tau_C Dep$、期末回收 NWC、忽略沉没成本与利息。" },

  { group: "L5-6 CAPM与有效市场", name: "两资产组合方差与夏普比率", math: "$$\\sigma_p^2 = x_1^2\\sigma_1^2 + x_2^2\\sigma_2^2 + 2x_1x_2\\rho_{12}\\sigma_1\\sigma_2, \\qquad \\text{Sharpe} = \\frac{E[R_p] - r_f}{\\sigma_p}$$", note: "切点组合（市场组合）使夏普比率最大化。" },
  { group: "L5-6 CAPM与有效市场", name: "CAPM 证券市场线 (SML) & 贝塔", math: "$$E[R_i] = r_f + \\beta_i(E[R_M] - r_f), \\qquad \\beta_i = \\frac{\\text{Cov}(R_i, R_M)}{\\text{Var}(R_M)} = \\frac{\\sigma_i \\rho_{i,M}}{\\sigma_M}$$", note: "组合贝塔 $\\beta_P = \\sum x_i \\beta_i$；只有系统风险获补偿。" },
  { group: "L5-6 CAPM与有效市场", name: "Fama-French 三因子模型 & Alpha", math: "$$R_t - r_{ft} = \\alpha + b(R_{Mt}-r_{ft}) + s\\cdot SMB_t + h\\cdot HML_t + e_t$$", note: "事件研究：$AR_{i\\tau} = R_{i\\tau} - E(R_{i\\tau})$，$CAR = \\sum AR$。" },

  { group: "L7 资本结构", name: "MM 第一 & 第二定理（无税完美市场）", math: "$$V_L = V_U = E + D, \\qquad r_E = r_U + \\frac{D}{E}(r_U - r_D), \\qquad r_{\\text{pretax WACC}} = r_U$$", note: "$D/E$ 必用市值！杠杆推高 $r_E$ 恰好抵消便宜债务权重。" },
  { group: "L7 资本结构", name: "无杠杆与杠杆贝塔（Hamada 无税）", math: "$$\\beta_U = \\frac{E}{E+D}\\beta_E + \\frac{D}{E+D}\\beta_D \\iff \\beta_E = \\beta_U + \\frac{D}{E}(\\beta_U - \\beta_D)$$", note: "若 $\\beta_D=0$，则 $\\beta_U = \\frac{\\beta_E}{1+D/E}$；计算时 $D$ 用<strong>净债务 = 债务 - 现金</strong>。" },
  { group: "L7 资本结构", name: "有企业税：税后 WACC 与项目捷径式", math: "$$r_{\\text{WACC}} = \\frac{E}{V}r_E + \\frac{D}{V}r_D(1-\\tau_C) = r_U - d \\cdot \\tau_C \\cdot r_D$$", note: "适用于固定目标负债率 $d=D/(D+E)$。" },
  { group: "L7 资本结构", name: "APV 法与永久性债务税盾", math: "$$V_L = V_U + PV(\\text{税盾}), \\qquad \\text{永久不变债：} PV(\\text{税盾}) = \\tau_C D$$", note: "固定债用 $r_D$ 折现税盾；目标杠杆率用 $r_U$ 折现税盾；本金不抵税！" },
  { group: "L7 资本结构", name: "个人所得税有效税率（Ch.18.8）", math: "$$\\tau^* = 1 - \\frac{(1-\\tau_C)(1-\\tau_e)}{1-\\tau_i}, \\qquad r_D^* = r_D\\frac{1-\\tau_i}{1-\\tau_e}$$", note: "若 $\\tau_i > \\tau_e$，个人税削弱债务税盾优势。" },
  { group: "L7 资本结构", name: "完整权衡理论 & 债务积压临界条件", math: "$$V_L = V_U + PV(\\text{TS}) - PV(\\text{困境}) - PV(\\text{债代理}) + PV(\\text{杠代理}), \\quad \\frac{NPV}{I} > \\frac{\\beta_D D}{\\beta_E E}$$", note: "当 $NPV/I$ 小于截点时，困境公司股东会拒绝正 NPV 项目。" },

  { group: "L8-11 分红/IPO/治理/并购", name: "实际股息税率与除息日跌幅（L8）", math: "$$P_{\\text{cum}} - P_{\\text{ex}} = Div(1 - \\tau_d^*), \\qquad \\tau_d^* = \\frac{\\tau_d - \\tau_g}{1 - \\tau_g}$$", note: "完美市场 $\\tau_d^* = 0$，除息日跌幅恰好等于 $Div$。" },
  { group: "L8-11 分红/IPO/治理/并购", name: "VC 融资前/后估值（L9）", math: "$$\\text{Post-money} = \\text{Pre-money} + \\text{新投入资金}, \\qquad P_{\\text{发行}} = \\frac{\\text{Pre-money}}{N_{\\text{原股本}}}$$", note: "新投资人占比 = 投入资金 / 融后估值。" },
  { group: "L8-11 分红/IPO/治理/并购", name: "并购换股收购正 NPV 条件（L11）", math: "$$\\text{换股比例 } \\frac{x}{N_T} < \\frac{P_T}{P_A}\\left(1 + \\frac{S}{T}\\right)$$", note: "现金收购正 NPV 条件：收购溢价 $\\le S$（协同效应现值）。" },

  { group: "L12-13 期权与实物期权", name: "欧式期权买卖权平价关系（L12）", math: "$$S + p(S, K) = c(S, K) + PV(K)$$", note: "无股息欧式期权通用！美式看涨不付股息时 $C = c$。" },
  { group: "L12-13 期权与实物期权", name: "二叉树复制组合与风险中性定价（L12）", math: "$$c = \\frac{\\pi^* c_u + (1-\\pi^*)c_d}{1+r_f}, \\qquad \\pi^* = \\frac{1 + r_f - d}{u - d}, \\qquad \\Delta = \\frac{c_u - c_d}{S(u-d)}$$", note: "真实上涨概率 $\\pi$ 不进公式！多期从到期日倒推；美式每节点取 $\\max(\\text{立即行权}, \\text{继续持有})$。" },
  { group: "L12-13 期权与实物期权", name: "Black-Scholes-Merton (BSM) 公式（L12-13）", math: "$$c = S N(d_1) - PV(K) N(d_2), \\qquad d_1 = \\frac{\\ln[S/PV(K)]}{\\sigma\\sqrt{T}} + \\frac{\\sigma\\sqrt{T}}{2}, \\quad d_2 = d_1 - \\sigma\\sqrt{T}$$", note: "看跌：$p = PV(K)N(-d_2) - SN(-d_1)$；有股利/等待成本用 $S^x = S - PV(\\text{Div})$；树参数 $u = e^{\\sigma\\sqrt{\\Delta t}}, d=1/u$。" }
];

/* ============================================================
   20张高频考前闪卡（点击翻转自测）
   ============================================================ */
window.CF_DATA.flashcards = [
  { tag: "L7 资本结构", q: "无税完美市场中，债务利率 rD 明显低于股权成本 rE，为什么借更多便宜债却不能降低公司 WACC？", a: "因为借债把公司资产的全部波动风险集中压在更薄的股权上，导致股权成本 $r_E = r_U + \\frac{D}{E}(r_U - r_D)$ 同步上升。便宜债务权重增加带来的成本节约，<strong>正好被 $r_E$ 的上升 100% 抵消</strong>，因此税前 WACC 恒等于无杠杆成本 $r_U$。" },
  { tag: "L7 资本结构", q: "WACC 法、APV 法、FTE 法三大估值方法分别在什么情境下最好用？", a: "① <strong>WACC 法</strong>：公司维持<strong>固定目标负债率 $D/V$</strong> 且只有税盾摩擦时最简便；<br/>② <strong>APV 法</strong>：公司保持<strong>固定/预定债务额</strong>、杠杆逐年变化（如 LBO）、或存在发行成本/政府贴息/财务困境成本时最清晰；<br/>③ <strong>FTE 法</strong>：资本结构极复杂、难以分别估出其他证券和税盾价值时使用。" },
  { tag: "L7 资本结构", q: "破产本身在完美资本市场中会毁灭公司价值吗？现实中是谁为财务困境成本买单？", a: "① 在完美市场中<strong>不会</strong>！经营失败导致的贬值是“经济困境”，破产只是把所有权从股东无成本移交给债权人；<br/>② 在现实中存在 3–4% 直接成本和 10–20% 间接成本。因为债权人事前预期到违约损失而减少放贷金额（或要更高利率），所以最终由<strong>举债时的原有股东</strong>承担全部财务困境成本现值！" },
  { tag: "L7 资本结构", q: "什么是“资产替代问题”与“债务积压（投资不足）问题”？二者分别发生在什么状态？", a: "两者都发生在高杠杆公司<strong>面临财务困境</strong>时：<br/>① <strong>资产替代（过度投资）</strong>：股东拿债权人的钱去赌 <strong>NPV < 0 的高风险项目</strong>（赢归股东、输归债权人）；<br/>② <strong>债务积压（投资不足）</strong>：股东拒绝 <strong>NPV > 0 的好项目</strong>（因利润先被债权人拿去还债），只有当 $\\frac{NPV}{I} > \\frac{\\beta_D D}{\\beta_E E}$ 时股东才愿投。" },
  { tag: "L7 资本结构", q: "为什么说高杠杆也有“代理收益”？哪类公司更适合高杠杆？", a: "举债可以：① 避免发股稀释，保持<strong>所有权集中</strong>；② 刚性付息<strong>抽干自由现金流</strong>，防止高管建帝国和过度在职消费；③ 引入债权人监督与破产失业威慑。因此<strong>低增长、现金流稳定、有形资产多</strong>的成熟公司适合高杠杆；<strong>高研发、高波动、无形资产多</strong>的科技公司适合低杠杆。" },
  { tag: "L7 资本结构", q: "解释融资优序理论（Pecking Order）的排序及背后的信息不对称逻辑。", a: "排序：<strong>内部留存收益 > 债务融资 > 外部发行新股</strong>。<br/>逻辑（柠檬原理）：高管比外部投资者更了解公司真实价值，只在觉得股价<strong>被高估</strong>时才愿发新股；投资者据此把发股当利空立刻砸盘（逆向选择折价），导致发股隐性成本最高，成为最后选择。" },
  { tag: "L8 分红政策", q: "A 股分红的四个关键日期顺序是什么？股权登记日与除权除息日什么关系？", a: "顺序：<strong>股息宣告日 → 股权登记日 → 除权除息日 → 付息日</strong>。<br/>在沪深两市，<strong>股权登记日就是除权除息日的前一个交易日</strong>。登记日收盘前持股享有分红；除权除息日当天及以后买入不再享有本次分红，股价相应除息下调。" },
  { tag: "L8 分红政策", q: "什么是“股息之谜（Dividend Puzzle）”？中国 A 股的股息红利税怎么收？", a: "<strong>股息之谜（Black 1976）：</strong>当股息税率高于资本利得税率且资本利得可递延时，按理说公司应用回购替代现金分红，为何现实仍大量派息？（解释：顾客效应、代理成本制约、股息信号作用）。<br/><strong>中国税制：</strong>无二级市场资本利得税；股息红利税按持股期差异征收：<strong>≤1个月 20%，1个月–1年 10%，>1年免征（0%）</strong>。" },
  { tag: "L8 分红政策", q: "为什么公司增加股息时市场反应有时是正的、有时反而是负的？为什么减股息冲击更大？", a: "① 正常情况下加息传递“管理层确信未来盈利长期可持续增长”的<strong>积极信号</strong>；但也可能暗示<strong>公司已找不到正 NPV 投资机会（成长见顶）</strong>，反成负面信号。<br/>② 因管理层实行<strong>股息平滑（Lintner）</strong>、把削减股息当最后不得已的手段，一旦减息说明经营真出大问题，故负面跌幅远大于加息涨幅。" },
  { tag: "L9 上市IPO", q: "解释 IPO“绿鞋条款（超额配售选择权）”在上市后大涨与破发时的两种操作！", a: "主承销商按发行价超额发售最多 <strong>15%</strong> 股份（先建立空头），上市后 30 日内：<br/>• <strong>股价大涨：</strong>行使绿鞋，要求发行人按发行价增发 15% 股票平空头；<br/>• <strong>跌破发行价：</strong>不行使增发权，直接用超售资金在<strong>二级市场低价买回股票护盘</strong>并平空头。" },
  { tag: "L9 上市IPO", q: "IPO 四大之谜是什么？什么是“赢者诅咒（Winner's Curse）”？", a: "<strong>四大之谜：</strong>① 首日普遍折价（留钱在桌上）；② 发行量高度顺周期；③ 7% 承销费高且规模不敏感；④ 上市后 3–5 年长期跑输同行。<br/><strong>赢者诅咒：</strong>热门好股超额认购严重、散户只能中很少签；破发烂股没人抢、散户全额中签！为补偿不知情投资者的吃亏，承销商必须系统性低估发行价。" },
  { tag: "L9 上市IPO", q: "SPAC 上市真的比传统 IPO 更便宜吗？发起人靠什么赚钱？", a: "<strong>并不便宜！</strong>Gahng et al. (2021) 研究表明 SPAC 总成本中位数高达 <strong>14.6%</strong>（传统 IPO 仅 3.2%），且合并后年均跑输市场 25%。高成本源于发起人白拿 <strong>20% 干股（Promote）</strong>以及每单位附带的认股权证稀释效应。" },
  { tag: "L10 公司治理", q: "什么是“股权金字塔结构”和“隧道效应（Tunneling）”？", a: "家族通过多层公司层层控股（如每层持 51%），顺着金字塔往下，<strong>投票权/控制权远大于现金流量权（连乘递减）</strong>。大股东因此有强烈动机通过关联交易、担保、资产转移等手段把底层公司的利润输送给自己持股更高的顶层公司，掏空中小股东——即<strong>隧道效应</strong>。" },
  { tag: "L10 公司治理", q: "中国特色现代国有企业治理中，党委（党组）与董事会是什么关系？什么是“三重一大”？", a: "<strong>关系：</strong>党委发挥<strong>领导作用（把方向、管大局、保落实）</strong>，对重大事项进行<strong>前置研究讨论（必经程序）</strong>，但<strong>前置研究 ≠ 最终决策</strong>，仍须由<strong>董事会独立审议表决</strong>，不得以党委会代替董事会。<br/><strong>“三重一大”：</strong>重大决策事项、重要人事任免、重大项目安排、大额资金运作。" },
  { tag: "L11 兼并收购", q: "并购宣布时，为何目标公司大涨 +15%、收购方却平均几乎不涨（中位数 0%）？", a: "① 存在竞争竞拍与搭便车问题，迫使收购方把<strong>几乎全部协同效应都作为收购溢价让渡给了目标股东</strong>；<br/>② 部分 CEO 受利益冲突（建立帝国）或<strong>自负假说（Hubris）</strong>驱动出价过高，导致半数收购方股价下跌。" },
  { tag: "L11 兼并收购", q: "什么是并购中的“搭便车问题”？杠杆收购（LBO）和挤出合并如何破解它？", a: "小股东认为不交股可以白蹭收购方整改后的股价上涨（从 <span class='cur'>$</span>45 涨到 <span class='cur'>$</span>75），于是都不接受 <span class='cur'>$</span>60 要约。<br/>• <strong>LBO 破解：</strong>收购方借债买股并在控股后把巨债绑定在目标公司账上，压低留守小股东持股价值，使其无便车可搭；<br/>• <strong>挤出合并破解：</strong>法律允许控股方强制未交股小股东按要约价卖股（且可用股票支付）。" },
  { tag: "L12 金融期权", q: "为什么不分红股票的美式看涨期权绝不该提前行权，而美式看跌期权却可能提前行权？", a: "• <strong>美式看涨：</strong>由平价关系 $c=(S-K)+[K-PV(K)]+p > S-K$，提前行权会白白扔掉 <strong>$K$ 的货币时间价值</strong>和<strong>下跌保护（看跌期权价值）</strong>，直接卖掉期权比行权更赚，故 $C=c$。<br/>• <strong>美式看跌：</strong>深度实值时 $p=(K-S)-[K-PV(K)]+c$ 可能小于 $K-S$，提前行权能早点拿回现金 $K$ 赚利息，故 $P \\ge p$。" },
  { tag: "L12 金融期权", q: "二叉树期权定价中，股票真实上涨概率 π（如 80%）为什么不出现在定价公式里？", a: "因为期权可以由“$\\Delta$ 股股票 + 无风险债 $B$”无套利精确复制。市场对股票真实上涨概率与风险偏好的全部共识，<strong>已经完全反映在当前股价 $S$ 之中</strong>。给定 $S$，无套利唯一决定期权价格，只需用风险中性概率 $\\pi^* = \\frac{1+r_f-d}{u-d}$。" },
  { tag: "L12a 青山镍劫", q: "在《青山的镍劫》中，套期保值本为避险，为何反而酿成史诗级逼空危机？", a: "四大致命共振：① <strong>标的物交割错配</strong>（青山产 80% 高冰镍，LME 须交 99.8% 电解镍，极端行情下无法实物交割）；② <strong>空单规模远超库存</strong>（20 万吨空单 vs LME 仅 7.48 万吨库存）且 17 万吨在 OTC 缺乏监控；③ <strong>俄乌冲突黑天鹅</strong>冲击俄镍供应；④ <strong>LME 事发前无涨跌停板、无持仓限额</strong>放大逼空。" },
  { tag: "L13 实物期权", q: "同样是 NPV 为负的项目，为什么 Airbus 联营项目在欧式放弃期权下仍应拒绝，改成美式放弃期权却翻正应接受？", a: "传统 NPV = -3.5m。欧式只能在 t=2 退股，放弃期权现值仅 3.046m（总 NPV = -0.454m < 0）。改成美式允许 t=1 退股后，在 t=1 下跌节点（$S_d=40$），<strong>立即行权拿 49-40=9m 远高于继续持有的 7.196m</strong>！提前行权把期权价值拉升到 3.810m，总 NPV 翻正至 <strong>+0.310m > 0</strong>！" }
];

/* ============================================================
   3天考前冲刺打卡计划
   ============================================================ */
window.CF_DATA.sprintPlan = [
  {
    day: "Day 1 · 零基础吃透 L7–L9",
    badge: "资本结构 + 分红 + IPO",
    tasks: [
      { id: "sp-1", text: "精读第7讲（上）：搞懂 MM I/II、自制杠杆套利、Hamada 贝塔与 WACC/APV/FTE" },
      { id: "sp-2", text: "动手玩一遍「MM定理与权衡理论交互实验室」，建立图形直觉" },
      { id: "sp-3", text: "精读第7讲（下）：破产成本、债务积压公式(16.2)、代理收益与融资优序" },
      { id: "sp-4", text: "精读第8讲分红：A公司三策略推导、实际股息税率公式、留存权衡与信号" },
      { id: "sp-5", text: "精读第9讲上市：Pre/Post 估值、绿鞋护盘、赢者诅咒例23.4、SPAC 与 SEO 配股" }
    ]
  },
  {
    day: "Day 2 · 拿下 L10–L13 与压轴大题",
    badge: "治理 + 并购 + 期权 + 实物期权",
    tasks: [
      { id: "sp-6", text: "精读第10讲公司治理：董事会、中国特色国企前置把关、SOX、金字塔隧道效应" },
      { id: "sp-7", text: "精读第11讲并购：海光-曙光换股计算、毒丸/露华浓规则、搭便车与 LBO/挤出合并" },
      { id: "sp-8", text: "精读第12讲金融期权：买卖权平价、提前行权铁律、两期二叉树空白页精解与 BSM" },
      { id: "sp-9", text: "精读案例 12a《青山的镍劫》：梳理标的错配、LME vs 上期所风控对比" },
      { id: "sp-10", text: "攻克第13讲实物期权：亲手重算 FR II 扩张期权与 Airbus 欧/美式放弃期权！" }
    ]
  },
  {
    day: "Day 3 · 全课程 1–13 讲总复习冲刺",
    badge: "公式盲背 + 闪卡 + 45题模拟",
    tasks: [
      { id: "sp-11", text: "快速过一遍第1–6讲（含2a）总复习页：债券久期、Gordon、EAC、CML/SML、EMH" },
      { id: "sp-12", text: "打开顶部「背诵遮罩」功能，把「全课程必背公式总表」从头盲默一遍" },
      { id: "sp-13", text: "刷完 20 张「高频考点与避坑闪卡」，确保每道论述题能答出关键词" },
      { id: "sp-14", text: "完成「期末全真刷题库」全部 45 题，并清零错题本里的每一道错题！" },
      { id: "sp-15", text: "考前检查科学计算器（ln、e^x、开方），睡个好觉稳拿高分！" }
    ]
  }
];
