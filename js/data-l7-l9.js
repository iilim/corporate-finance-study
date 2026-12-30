/* ============================================================
   第7讲（上/下）、第8讲、第9讲：零基础精学模块
   覆盖 Ch.14, 15, 16, 17, 18, 23 + 中国资本市场实务
   ============================================================ */
window.CF_DATA = window.CF_DATA || {};
window.CF_DATA.coreLectures = window.CF_DATA.coreLectures || [];

window.CF_DATA.coreLectures.push(
  /* ==================== 第7讲（上） ==================== */
  {
    id: "l7a",
    num: "07上",
    shortTitle: "资本结构 Part 1",
    title: "第7讲（上）资本结构：MM定理、利息税盾与估值方法",
    teacher: "李怡宗 教授 · Ch.14.1–14.3, Ch.15.1–15.2, Ch.18",
    priority: "核心精学 · 必考计算",
    summary: "从“切蛋糕”直觉出发，彻底搞懂无税MM第一/第二定理、自制杠杆套利、杠杆贝塔、企业税与个人税税盾，以及 WACC / APV / FTE 三大估值法与项目资本成本。",
    tags: ["MM I & II", "自制杠杆", "Hamada贝塔", "利息税盾", "WACC/APV/FTE"],
    labId: "lab-mm",
    intuition: `
      <p><strong>零基础先懂一件事：</strong>一家公司手里有一堆能赚钱的资产（厂房、技术、客户），这就像一块<strong>已经烤好的蛋糕</strong>。公司融资只有两种主要渠道：<strong>借债（Debt, $D$）</strong>和<strong>发股（Equity, $E$）</strong>。</p>
      <p><strong>资本结构（Capital Structure）</strong>就是决定“把这块蛋糕切多少给债权人、切多少给股东”。</p>
      <ul>
        <li><strong>理想世界（完美市场，无税、无破产成本）：</strong>怎么切蛋糕，蛋糕总大小（公司总价值 $V = E+D$）都不变！这就是 <strong>MM第一定理</strong>。虽然借债便宜（$r_D$ 低），但借债让股东风险暴增（$r_E$ 飙升），一降一升正好抵消，综合成本 WACC 纹丝不动（<strong>MM第二定理</strong>）。</li>
        <li><strong>现实世界第一步——引入企业所得税：</strong>政府也要来分蛋糕！但税法规定<strong>利息可以在税前扣除</strong>，而股利不能。每多借债付1元利息，就少交 $\\tau_C$ 元税（<strong>利息税盾</strong>），相当于把政府那块蛋糕切回来分给投资者，公司总价值上升！</li>
      </ul>
    `,
    sections: [
      {
        id: "l7a-s1",
        title: "一、杠杆如何放大风险与回报？MM第一定理与自制杠杆",
        content: `
          <p><strong>完美资本市场的三大假设：</strong>① 无税、无交易/发行成本（Frictionless）；② 融资决策不改变资产产生的总现金流，也不泄露新信息；③ 投资者和公司能按相同市场价格买卖同样证券（一价定律）。</p>
          <div class="formula-box">
            <div class="formula-label">MM 第一定理（无税完美市场）</div>
            <div class="formula-math cloze-target">$$V_L = E + D = V_U = A$$</div>
            <div class="formula-note">杠杆公司总价值 $V_L$ 等于无杠杆公司价值 $V_U$，等于资产现金流的现值 $A$，与资本结构无关。</div>
          </div>
          <h3>为什么一定成立？——自制杠杆（Homemade Leverage）</h3>
          <p>假如公司需要筹资 <span class='cur'>$</span>1000，1年后经济强劲值 <span class='cur'>$</span>1400、衰弱值 <span class='cur'>$</span>900（各50%概率），无风险利率 5%：</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>证券类型</th><th>期初价值</th><th>经济强劲(50%)</th><th>经济衰弱(50%)</th><th>期望回报率</th></tr></thead>
              <tbody>
                <tr><td>无杠杆股权（全权益）</td><td><span class='cur'>$</span>1000</td><td><span class='cur'>$</span>1400 (+40%)</td><td><span class='cur'>$</span>900 (-10%)</td><td><strong>15%</strong></td></tr>
                <tr><td>无风险债务（借<span class='cur'>$</span>500）</td><td><span class='cur'>$</span>500</td><td><span class='cur'>$</span>525 (+5%)</td><td><span class='cur'>$</span>525 (+5%)</td><td><strong>5%</strong></td></tr>
                <tr><td>杠杆股权（余下<span class='cur'>$</span>500）</td><td><span class='cur'>$</span>500</td><td><span class='cur'>$</span>875 (+75%)</td><td><span class='cur'>$</span>375 (-25%)</td><td><strong>25%</strong></td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>复制杠杆股权：</strong>若公司不借债，投资者可自己掏 <span class='cur'>$</span>500 + 以5%利率借 <span class='cur'>$</span>500 买入全权益股票，到期还 <span class='cur'>$</span>525，净得 <span class='cur'>$</span>875 或 <span class='cur'>$</span>375——与买杠杆股权<strong>完全一模一样</strong>！</li>
            <li><strong>复制无杠杆股权：</strong>若公司借了债，投资者可花 <span class='cur'>$</span>500 买公司债券 + <span class='cur'>$</span>500 买杠杆股票，合计现金流 <span class='cur'>$</span>1400 或 <span class='cur'>$</span>900——完美抵消杠杆！</li>
            <li><strong>结论：</strong>投资者自己就能免费调杠杆，绝不会为“公司帮你加杠杆”多付一分钱。因此<strong>杠杆资本重整</strong>（借债去分红或回购股票）在完美市场中不改变总价值。</li>
          </ul>
        `,
        examples: [
          {
            title: "课件原题 · 替代示例 14.2：利用自制杠杆进行无风险套利",
            problem: "两家资产完全相同的公司，期末现金流均为 <span class='cur'>$</span>1400（强劲）或 <span class='cur'>$</span>900（衰弱）。无杠杆公司股权市值 <span class='cur'>$</span>1010；杠杆公司有 <span class='cur'>$</span>500 无风险债（利率5%）和 <span class='cur'>$</span>500 杠杆股权（总市值 <span class='cur'>$</span>1000）。MM I 成立吗？如何套利？",
            solution: `
              <p><strong>步骤 1（判断是否违背 MM I）：</strong>两家资产相同但总市值不等（<span class='cur'>$</span>1010 ≠ <span class='cur'>$</span>1000），违背一价定律，存在套利空间。</p>
              <p><strong>步骤 2（买便宜的 + 卖贵的）：</strong>杠杆公司便宜（<span class='cur'>$</span>1000），无杠杆公司贵（<span class='cur'>$</span>1010）。</p>
              <ul>
                <li>花 <span class='cur'>$</span>500 买杠杆股权 + 花 <span class='cur'>$</span>500 买杠杆公司债券（共支出 <span class='cur'>$</span>1000），期末稳拿 <span class='cur'>$</span>375+<span class='cur'>$</span>525=<span class='cur'>$</span>900 或 <span class='cur'>$</span>875+<span class='cur'>$</span>525=<span class='cur'>$</span>1400；</li>
                <li>同时<strong>卖空</strong>无杠杆公司股权，期初收入 +<span class='cur'>$</span>1010，期末需支付 -<span class='cur'>$</span>900 或 -<span class='cur'>$</span>1400。</li>
              </ul>
              <p><strong>步骤 3（锁定结果）：</strong>期初净赚 <strong><span class='cur'>$</span>10</strong>，期末无论好坏净现金流均为 <strong><span class='cur'>$</span>0</strong>！大量套利者买入杠杆公司、卖出无杠杆公司，最终拉平两家总市值。</p>
            `
          }
        ]
      },
      {
        id: "l7a-s2",
        title: "二、MM第二定理、税前WACC 与 杠杆贝塔（Hamada）",
        content: `
          <p>既然无税完美市场中总价值不变，投资者持有“全部股权+全部债权”就等于持有公司全部资产，因此<strong>税前加权平均资本成本恒等于无杠杆资本成本 $r_U$</strong>：</p>
          <div class="formula-box">
            <div class="formula-label">MM 第二定理（无税）与税前 WACC</div>
            <div class="formula-math cloze-target">$$r_U = r_{\\text{pretax WACC}} = \\frac{E}{E+D} r_E + \\frac{D}{E+D} r_D \\iff r_E = r_U + \\frac{D}{E}(r_U - r_D)$$</div>
            <div class="formula-note">重点：<strong>$D/E$ 必须用市场价值（市值），不能用账面价值！</strong>随着 $D/E$ 上升，便宜债务权重变大，但 $r_E$ 线性（或曲线）飙升，两者完美抵消使 $r_{\\text{WACC}} = r_U$ 保持水平。</div>
          </div>
          <h3>财务杠杆如何放大股权贝塔（系统性风险）？</h3>
          <div class="formula-box">
            <div class="formula-label">无杠杆（资产）贝塔与杠杆股权贝塔（无税）</div>
            <div class="formula-math cloze-target">$$\\beta_U = \\beta_A = \\frac{E}{E+D}\\beta_E + \\frac{D}{E+D}\\beta_D \\iff \\beta_E = \\beta_U + \\frac{D}{E}(\\beta_U - \\beta_D)$$</div>
            <div class="formula-note">当债务近似无风险（$\\beta_D = 0$）时，退化为常考的 Hamada 简化式：$\\beta_U = \\frac{\\beta_E}{1 + D/E}$，或 $\\beta_E = (1 + D/E)\\beta_U$。</div>
          </div>
          <div class="callout callout-exam">
            <div class="callout-title">🔥 期末高频陷阱：现金 = 负债务（Net Debt）！</div>
            <p>账上有大量现金的公司（如例 14.8 思科公司），必须先算<strong>净债务 = 债务 - 现金与短期投资</strong>，企业价值 $EV = E + \\text{净债务}$。持有无风险现金会<strong>拉低</strong>股权贝塔，所以现金充裕公司的 $\\beta_E$ 反而小于资产贝塔 $\\beta_U$！</p>
          </div>
        `,
        examples: [
          {
            title: "课件原题 · 例 14.5 & 例 14.8（减杠杆算 rE / 思科净债务算资产成本）",
            problem: "(1) NRG 公司市值 D/E=2，当前 rD=6%，rE=12%。若发股还债使 D/E 降至 1、rD 降至 5.5%，新的 rE 和 WACC 是多少？(2) 思科股权市值 1024 亿，债务 162 亿，现金 486 亿，βE=1.23，βD=0，rf=2%，MRP=5%，求无杠杆资本成本 rU。",
            solution: `
              <p><strong>(1) NRG 解答：</strong>先求不变的无杠杆成本 $r_U = \\frac{1}{3}(12\\%) + \\frac{2}{3}(6\\%) = 8\\%$。降杠杆后 $D/E=1$，$r_E = 8\\% + 1 \\times (8\\% - 5.5\\%) = \\mathbf{10.5\\%}$。此时 $r_{\\text{WACC}} = 0.5\\times 10.5\\% + 0.5\\times 5.5\\% = \\mathbf{8\\%}$（保持不变！）。</p>
              <p><strong>(2) 思科解答：</strong>净债务 $D = 162 - 486 = -324$ 亿；企业价值 $EV = E + D = 1024 - 324 = 700$ 亿。<br/>
              $\\beta_U = \\frac{E}{EV}\\beta_E + \\frac{D}{EV}\\beta_D = \\frac{1024}{700}\\times 1.23 + 0 = \\mathbf{1.80}$（高于 $\\beta_E=1.23$！）。<br/>
              由 CAPM：$r_U = 2\\% + 1.80 \\times 5\\% = \\mathbf{11.0\\%}$。</p>
            `
          }
        ]
      },
      {
        id: "l7a-s3",
        title: "三、企业所得税与利息税盾（以及个人所得税调整）",
        content: `
          <p>现实中利息可以税前扣除，公司每付1元利息，实际税后流出只有 $(1-\\tau_C)$ 元，省下的 $\\tau_C \\times \\text{利息}$ 就是<strong>利息税盾（Interest Tax Shield）</strong>。</p>
          <div class="formula-box">
            <div class="formula-label">有企业所得税时的 MM I（APV形式）与税后 WACC</div>
            <div class="formula-math cloze-target">$$V_L = V_U + PV(\\text{利息税盾}) \\qquad r_{\\text{WACC}} = \\frac{E}{E+D}r_E + \\frac{D}{E+D}r_D(1-\\tau_C)$$</div>
            <div class="formula-note">如果只考虑企业所得税（不考虑破产成本），负债越高税盾越大、WACC 越低，理论最优资本结构会是 100% 举债（现实并非如此，第7讲下会引入破产与代理成本来修正）。</div>
          </div>
          <h3>利息税盾怎么算？核心看公司的“借债政策”！</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>债务政策假设</th><th>税盾风险特征与折现率</th><th>税盾现值公式</th></tr></thead>
              <tbody>
                <tr><td><strong>① 固定/预先规划的债务水平</strong>（例：永久不变债 $D$，或明确10年期债券）</td><td>税盾风险与债务本身风险相同 → 用 <strong>$r_D$</strong>（无风险时用 $r_f$）折现</td><td>永久债：$\\mathbf{PV(\\text{TS}) = \\tau_C D}$；有限期年金按 $r_D$ 折现（本金不可抵税！）</td></tr>
                <tr><td><strong>② 维持固定目标杠杆率 $D/V$</strong>（债务随公司价值动态调整）</td><td>未来债务与公司现金流同频波动 → 用 <strong>$r_U$</strong> 折现（或直接用税后 WACC 法！）</td><td>$PV(\\text{TS}) = V_L(\\text{WACC折现}) - V_U(r_U\\text{折现})$</td></tr>
              </tbody>
            </table>
          </div>
          <h3>进阶必看：引入个人所得税（课件 Ch.18.8，p.38–40）</h3>
          <p>现实中，债权人收利息交个人利息税 $\\tau_i$，股东收股利/资本利得交个人股权税 $\\tau_e$。通常 $\\tau_i > \\tau_e$，这会<strong>削弱</strong>债务的税收优势！</p>
          <div class="formula-box">
            <div class="formula-label">含个人所得税的有效税盾率 $\\tau^*$ 与调整后债务成本 $r_D^*$</div>
            <div class="formula-math cloze-target">$$r_D^* = r_D \\frac{1-\\tau_i}{1-\\tau_e} \\qquad \\tau^* = 1 - \\frac{(1-\\tau_C)(1-\\tau_e)}{1-\\tau_i}$$</div>
            <div class="formula-note">
              • APV 法：第 $t$ 年税盾 $= \\tau^* r_D^* D_{t-1}$；无杠杆成本 $r_U = \\frac{E}{E+D^s}r_E + \\frac{D^s}{E+D^s}r_D^*$（连续调债 $D^s=D$；按年调债 $D^s=D(1-\\tau_C\\frac{r_D}{1+r_D})$；永久债 $D^s=D(1-\\tau_C)$）。<br/>
              • WACC 法：若项目风险与杠杆和公司一致，<strong>市场观察到的 $r_E, r_D$ 已内含个人税，WACC 公式不变</strong>；若不一致，用 $r_{\\text{WACC}} = r_U - d \\cdot \\tau^* \\cdot r_D^*$。
            </div>
          </div>
        `,
        examples: [
          {
            title: "课件原题 · 例 15.2：有限期债券的利息税盾（注意本金不抵税！）",
            problem: "DFB 公司未来10年每年付无风险利息 1 亿美元，第10年末还本金 20 亿美元。企业税率 35%，无风险利率 5%，求利息税盾现值。",
            solution: `
              <p>每年利息税盾 $= 1 \\text{亿} \\times 35\\% = 0.35 \\text{亿美元}$（共10年年金）。</p>
              <p>注意：<strong>第10年偿还的20亿本金不能抵税！</strong>用 5% 折现10年期年金：</p>
              <p>$$PV(\\text{TS}) = 0.35 \\times \\frac{1}{0.05}\\left(1 - \\frac{1}{1.05^{10}}\\right) = 0.35 \\times 7.7217 = \\mathbf{2.7026\\text{ 亿美元}}$$</p>
            `
          }
        ]
      },
      {
        id: "l7a-s4",
        title: "四、有杠杆项目的三大估值法（WACC / APV / FTE）与项目资本成本",
        content: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>方法</th><th>核心公式</th><th>最适用场景与优缺点</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>WACC 法</strong></td>
                  <td>$V_L = \\sum \\frac{FCF_t}{(1+r_{\\text{WACC}})^t}$</td>
                  <td><strong>固定目标负债率 $D/V$ 时最简单！</strong>但只能体现税盾摩擦，项目风险和杠杆必须匹配。</td>
                </tr>
                <tr>
                  <td><strong>APV 法</strong></td>
                  <td>$V_L = \\sum \\frac{FCF_t}{(1+r_U)^t} + PV(\\text{TS}) + \\text{其他融资效应}$</td>
                  <td><strong>固定债务额、杠杆变动（如LBO）、或存在发行成本/补贴/财务困境成本时最灵活清晰！</strong></td>
                </tr>
                <tr>
                  <td><strong>FTE 法</strong><br/>（股权现金流法）</td>
                  <td>$E = \\sum \\frac{FCFE_t}{(1+r_E)^t}$<br/><small>$FCFE = FCF - (1-\\tau_C)\\text{Int} + (D_t - D_{t-1})$</small></td>
                  <td>直接算股东价值，但必须逐期估算利息与净举债额，仅在资本结构极复杂时使用。</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>当新项目风险或杠杆 ≠ 公司平均水平怎么办？（Ch.18.5）</h3>
          <ol>
            <li><strong>第一步（找可比公司估 $r_U$）：</strong>找纯经营该新业务的上市公司，用它们的<strong>税前 WACC</strong> 算出无杠杆资本成本 $r_U = \\frac{E}{E+D}r_E + \\frac{D}{E+D}r_D$。</li>
            <li><strong>第二步（结合项目目标杠杆算项目 WACC）：</strong>
              <div class="formula-box">
                <div class="formula-label">项目专属 WACC 捷径公式（式 18.11）</div>
                <div class="formula-math cloze-target">$$r_{\\text{WACC}} = r_U - \\frac{D}{D+E}\\tau_C r_D = r_U - d \\cdot \\tau_C \\cdot r_D$$</div>
                <div class="formula-note">当项目维持固定目标负债率 $d = D/(D+E)$ 时，直接用这一行秒杀！例 18.6 苹果公司用账上富余现金（利率4%，税率35%）投新项目（$r_U=12\\%$），相当于净债务增加100%（$d=1$），故项目 $r_{\\text{WACC}} = 12\\% - 1 \\times 35\\% \\times 4\\% = 10.6\\%$！</div>
              </div>
            </li>
          </ol>
          <h3>融资的其他现实摩擦（Ch.18.7）</h3>
          <ul>
            <li><strong>证券发行成本：</strong>投行承销费等直接从项目 NPV 中扣除（IPO 约 7%，SEO 约 5%，债券约 1–2%）。</li>
            <li><strong>证券错误定价（例 18.8 GAP 贷款）：</strong>若公司被迫以高于公允利率的 6% 借 1 亿 5 年期贷款（真实公允利率仅 5%，税率 40%）：① 按公允利率 5% 算贷款本身 $NPV = -\\$4.33\\text{m}$（多付利息亏了钱）；② 但高利息也多带来税盾 $PV(\\text{TS}) = \\$10.39\\text{m}$；净效应 $= 10.39 - 4.33 = +\\$6.06\\text{m}$（比公允贷款的 8.66m 少了 2.60m）。</li>
            <li><strong>从债券信用利差反推财务困境成本（例 18.9）：</strong>面值 1 亿的 5 年期零息债，无风险利率 5%，到期收益率 12%。无风险现值 $100/1.05^5 = 78.35\\text{m}$，当前市值 $100/1.12^5 = 56.74\\text{m}$，预期违约总损失现值 $= 78.35 - 56.74 = 21.61$m；若其中 1/3 源于破产/财务困境成本，则 $PV(\\text{困境成本}) = 21.61/3 = \\mathbf{7.20\\text{m}}$。</li>
          </ul>
        `
      }
    ],
    quickChecks: [
      {
        q: "在无税的完美资本市场中，公司发债回购一半股票（杠杆资本重整）后，下列哪项正确？",
        options: [
          "债务更便宜，所以公司 WACC 下降、总价值上升",
          "股权资本成本 rE 上升，恰好抵消便宜债务的权重增加，WACC 与总价值均不变",
          "无杠杆贝塔 βU 会随杠杆上升而翻倍",
          "股东承受更大风险，因此公司总价值下降"
        ],
        answer: 1,
        explanation: "MM 第一与第二定理（无税）：杠杆不改变资产总风险（βU、rU 不变），也不改变总价值；rE = rU + (D/E)(rU - rD) 上升正好抵消低成本债务占比上升，税前 WACC 恒等于 rU。"
      },
      {
        q: "某公司维持固定的目标债务价值比 d=40%，无杠杆资本成本 rU=10%，债务成本 rD=5%，企业所得税率 25%（不考虑个人税）。该项目的税后 WACC 为多少？",
        options: ["10.0%", "9.5%", "9.0%", "8.5%"],
        answer: 1,
        explanation: "使用目标杠杆率下的 WACC 捷径公式（式18.11）：r_WACC = rU - d × τC × rD = 10% - 0.40 × 0.25 × 5% = 10% - 0.5% = 9.5%。"
      }
    ]
  },

  /* ==================== 第7讲（下） ==================== */
  {
    id: "l7b",
    num: "07下",
    shortTitle: "资本结构 Part 2",
    title: "第7讲（下）破产成本、代理成本、权衡理论与融资优序",
    teacher: "李怡宗 教授 · Ch.16.1–16.9",
    priority: "核心精学 · 必考理论+计算",
    summary: "为什么现实公司不 100% 借债？深入理解经济困境与财务困境的区别、破产成本、权衡理论、债权/股权双向代理冲突（资产替代、债务积压、自由现金流假说）以及信息不对称下的融资优序理论。",
    tags: ["权衡理论", "破产成本", "债务积压", "代理成本/收益", "柠檬原理", "融资优序"],
    intuition: `
      <p><strong>上节课留下的大悬念：</strong>如果只有企业税盾，借债越多越好，为什么微软、苹果、茅台这些大赚特赚的公司借债却很少？</p>
      <p><strong>答案是现实世界的三大摩擦：</strong></p>
      <ol>
        <li><strong>借太多会破产（财务困境成本）：</strong>一旦快还不起债，律师费高昂、客户跑光、员工跳槽、贱卖厂房，蛋糕本身被烧掉一大块！</li>
        <li><strong>借太多股东会“坑债权人”（债务代理成本），但借太少高管会“乱花钱”（股权代理成本）：</strong>举债是一把双刃剑，既产生对债权人的剥夺，也能倒逼高管勤俭持家！</li>
        <li><strong>信息不对称（融资信号）：</strong>高管比外人更懂公司真实价值。公司只有在觉得自己股价<strong>被高估</strong>时才急着发新股，所以发股会被市场当成坏消息砸盘，逼得公司形成了“先花自己钱、再借债、最后才发股”的<strong>融资优序</strong>！</li>
      </ol>
    `,
    sections: [
      {
        id: "l7b-s1",
        title: "一、完美市场下的破产 vs 现实中的财务困境成本（Ch.16.1–16.3）",
        content: `
          <h3>1. 关键区分：经济困境 vs 财务困境</h3>
          <ul>
            <li><strong>财务困境（Financial Distress）：</strong>履行偿债义务遇阻；<strong>违约（Default）</strong>是无法按期还本付息或违反限制性条款。</li>
            <li><strong>破产法两种形式：</strong>美国第7章<strong>清算（Liquidation）</strong>（卖资产关门，对应中国破产清算）vs 第11章<strong>重组（Reorganization）</strong>（暂停偿债、原管理层继续经营并提债务重组方案，大公司更常用，对应中国破产重整）。</li>
            <li><strong>完美市场中的破产真相（考点！）：</strong>经营失败导致资产贬值是<strong>经济困境</strong>（不论有没有债都会亏）；在完美市场中，破产本身<strong>不毁灭价值</strong>，只是把资产所有权从股东无成本转移给债权人（MM I 依然成立！）。</li>
          </ul>
          <h3>2. 现实中的破产成本（打破 MM I）</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>类型</th><th>典型占比</th><th>具体表现</th></tr></thead>
              <tbody>
                <tr><td><strong>直接破产成本</strong></td><td>破产前总资产市值的 <strong>3%–4%</strong></td><td>律师费、会计师/顾问费、漫长诉讼耗费的时间成本。</td></tr>
                <tr><td><strong>间接财务困境成本</strong></td><td>公司价值的 <strong>10%–20%</strong>（远大于直接成本！）</td><td>客户流失（担心没售后）、供应商断供、核心员工离职、应收账款难收、资产“救火式”贱卖、低效清算。</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>如何降低直接破产成本？</strong>① <strong>私下重组（Private Workout）</strong>：不走法庭直接与债权人协商；② <strong>预包装破产（Prepackaged Bankruptcy）</strong>：进法院前先和主要债权人谈好方案，快速走完程序。</p>
          <div class="callout callout-exam">
            <div class="callout-title">🔥 谁最终承担财务困境成本？—— 原有股东！</div>
            <p>虽然破产时股东受有限责任保护，但<strong>理性的债权人事前就料到了破产损失</strong>，在最初借钱给公司时就会少给钱（或要求更高利率），扣除额正好等于破产成本的现值。因此，<strong>原股东在举债那一刻就买单了！</strong></p>
          </div>
        `
      },
      {
        id: "l7b-s2",
        title: "二、权衡理论（Trade-off Theory）与最优资本结构（Ch.16.4）",
        content: `
          <div class="formula-box">
            <div class="formula-label">经典权衡理论估值公式（式 16.1）</div>
            <div class="formula-math cloze-target">$$V_L = V_U + PV(\\text{利息税盾}) - PV(\\text{财务困境成本})$$</div>
            <div class="formula-note">最优债务水平位于<strong>边际税盾收益 = 边际财务困境成本</strong>的顶点。</div>
          </div>
          <h3>决定 $PV(\\text{财务困境成本})$ 大小的三大定量因素：</h3>
          <ol>
            <li><strong>发生财务困境的概率：</strong>负债越高、现金流波动越大，概率越高。</li>
            <li><strong>困境发生时的损失幅度（行业差异）：</strong><strong>科技/研发公司</strong>核心是人才与无形资产，一旦危难全员跑路，困境成本极高 → <strong>低负债</strong>；<strong>房地产/公用事业</strong>有形资产易变现、现金流稳，困境成本低 → <strong>高负债</strong>。</li>
            <li><strong>折现率（高频难点！）：</strong>公司总是在经济衰退时破产，所以财务困境成本的现金流方向与大盘<strong>相反（负贝塔！）</strong>。公司本身 $\\beta$ 越高，困境成本的负 $\\beta$ 绝对值越大 → 折现率比无风险利率更低 → <strong>高 $\\beta$ 公司的困境成本现值更高！</strong></li>
          </ol>
        `,
        examples: [
          {
            title: "课件原题 · 替代示例 16.4：霍兰德公司最优债务选择",
            problem: "税率 39%，债务取 0、10、20、30、40、50 百万美元时，PV(税盾) 分别为 0, 3.9, 7.8, 11.7, 15.6, 19.5；PV(财务困境成本) 分别为 0, 0, 0, 3.38, 19.23, 23.47。最优债务是多少？",
            solution: `
              <p>逐档计算 <strong>净收益 = PV(税盾) - PV(财务困境成本)</strong>：</p>
              <ul>
                <li>D=10m：3.9 - 0 = +3.90m；D=20m：7.8 - 0 = +7.80m；</li>
                <li><strong>D=30m：11.7 - 3.38 = +8.32m（最大值！）</strong></li>
                <li>D=40m：15.6 - 19.23 = -3.63m；D=50m：19.5 - 23.47 = -3.97m。</li>
              </ul>
              <p>结论：最优债务水平为 <strong>3,000 万美元</strong>（净增价值 832 万美元）。</p>
            `
          }
        ]
      },
      {
        id: "l7b-s3",
        title: "三、杠杆的双刃剑：债务代理成本 vs 杠杆代理收益（Ch.16.5–16.7）",
        content: `
          <div class="formula-box">
            <div class="formula-label">完整版权衡理论（含代理效应）</div>
            <div class="formula-math cloze-target">$$V_L = V_U + PV(\\text{税盾}) - PV(\\text{财务困境成本}) - PV(\\text{债务代理成本}) + PV(\\text{杠杆代理收益})$$</div>
          </div>
          <h3>A. 债务的代理成本：财务困境时“股东剥夺债权人”的三种手段</h3>
          <ol>
            <li><strong>过度投资 / 资产替代（Asset Substitution）：</strong>濒临破产时，股东拿债权人的钱去赌 <strong>NPV < 0 的高风险项目</strong>——赌赢了大赚归股东，赌输了反正本来就要破产，损失归债权人！</li>
            <li><strong>投资不足 / 债务积压（Debt Overhang）：</strong>濒临破产时，即便遇到 <strong>NPV > 0 的好项目</strong>，股东也不愿掏钱投，因为赚来的钱会先被债权人拿走还债！
              <div class="formula-box">
                <div class="formula-label">债务积压临界条件（式 16.2 · 必考计算！）</div>
                <div class="formula-math cloze-target">$$\\frac{NPV}{I} > \\frac{\\beta_D D}{\\beta_E E}$$</div>
                <div class="formula-note">只有当新项目的获利指数 $NPV/I$ 超过截点 $\\frac{\\beta_D D}{\\beta_E E}$ 时，股东才会同意投资；否则宁愿把资金 $I$ 当股利分掉。</div>
              </div>
            </li>
            <li><strong>抽逃现金（Cashing Out）：</strong>贱卖资产立刻分现金股利给股东（本质是投资不足的变体）。</li>
          </ol>
          <p><strong>杠杆棘轮效应（Leverage Ratchet Effect）：</strong>一旦公司已有存量债务，① 股东有动机继续加杠杆（稀释老债权人），即使损害公司总价值；② 股东没有动力发股回购债务减杠杆（好处全被债权人拿走），即使能提升总价值。</p>
          <p><strong>缓解债权代理问题：</strong>① <strong>使用短期债务</strong>（期限越短代理成本越小）；② <strong>债务限制性条款（Debt Covenants）</strong>（限制分红/发新债/并购，但会牺牲经营灵活性）。</p>

          <h3>B. 杠杆的代理收益：举债如何“管住自利的高管”？</h3>
          <p>当股权分散时存在三大<strong>股权代理问题</strong>：① <strong>管理者壁垒效应（Entrenchment）</strong>；② <strong>过度在职消费（Perks）</strong>（发行新股后老股东只承担部分私人飞机费用）；③ <strong>管理层过度投资</strong>（源于<strong>建立帝国 Empire Building</strong>、<strong>过度自信</strong>、以及<strong>自由现金流假说</strong>——账上闲钱越多越容易乱花）。</p>
          <p><strong>举债的三大治理收益：</strong>① <strong>保持所有权集中</strong>（不稀释大股东股权）；② <strong>抽干自由现金流</strong>（刚性还本付息逼迫高管不敢乱花钱，且债权人会加强监督、破产威胁打破壁垒）；③ <strong>履行承诺义务</strong>（倒逼经营更拼命）。</p>
          <p><strong>结论对照：</strong>研发密集型高成长公司（闲钱少、风险高、困境成本大）→ <strong>低杠杆</strong>；低增长成熟现金牛（闲钱多、有形资产多、怕高管乱花钱）→ <strong>高杠杆</strong>。</p>
        `,
        examples: [
          {
            title: "课件原题 · 例 16.5 & 替代示例 16.5：债务积压最小 NPV 计算",
            problem: "沃尔玛 βE=0.20, D/E=0.22, βD=0.05；强生 βE=0.54, D/E=0.07, βD=0.05。两家各有 10 万美元新投资，求使股东获利的最小 NPV，谁的债务积压更严重？",
            solution: `
              <p>代入公式 $\\frac{NPV}{I} > \\frac{\\beta_D}{\\beta_E} \\cdot \\frac{D}{E}$：</p>
              <ul>
                <li><strong>沃尔玛截点：</strong>$(0.05 / 0.20) \\times 0.22 = 0.055$ → 最小 $NPV = 100,000 \\times 0.055 = \\mathbf{\\$5,500}$。</li>
                <li><strong>强生截点：</strong>$(0.05 / 0.54) \\times 0.07 = 0.00648$ → 最小 $NPV = 100,000 \\times 0.00648 = \\mathbf{\\$648}$。</li>
              </ul>
              <p>结论：<strong>沃尔玛</strong>的债务积压更严重（它会拒绝 NPV 在 0 到 <span class='cur'>$</span>5,500 之间的好项目！）。</p>
            `
          }
        ]
      },
      {
        id: "l7b-s4",
        title: "四、信息不对称、柠檬原理、融资优序与市场择时（Ch.16.8–16.9）",
        content: `
          <ul>
            <li><strong>置信原理（Credibility Principle）：</strong>空口无凭，只有“如果撒谎代价极高”的真实行动才是可信信号。</li>
            <li><strong>债务的信号传递理论：</strong>好公司敢借高债承诺还本付息，因为未来现金流强劲不怕违约；差公司不敢模仿（模仿会破产）→ <strong>举债传递积极信号</strong>！</li>
            <li><strong>发行股票的逆向选择与柠檬原理（Lemons Principle）：</strong>高管拥有私有信息，只有当他认为<strong>股价被高估</strong>时才愿意卖股票。买家像买二手车一样担心买到“柠檬（次品）”，于是<strong>宣告发行新股时股价立即下跌</strong>！（图 16.3：发行前股价往往先涨，宣告日跳水；因此公司常在财报发布后信息不对称最低时发股）。</li>
            <li><strong>融资优序理论（Pecking Order Theory）：</strong>由于发股存在严重的逆向选择折价，管理者融资的偏好排序是：
              <div class="formula-box">
                <div class="formula-label">融资优序（Pecking Order）排序</div>
                <div class="formula-math cloze-target">$$\\text{1. 内部留存收益} \\;\\succ\\; \\text{2. 债务融资（无风险债优先）} \\;\\succ\\; \\text{3. 外部发行新股（最后选择）}$$</div>
                <div class="formula-note">局限：低杠杆既可能是因为极赚钱（全靠留存收益就够），也可能是借不到债而被迫发股，因此优序理论无法单凭杠杆率直接预测最优结构。</div>
              </div>
            </li>
            <li><strong>市场择时理论（Market Timing）：</strong>资本结构往往是公司历史上“股价高估时发股、低估时借债或回购”累积出来的结果。</li>
          </ul>
        `
      }
    ],
    quickChecks: [
      {
        q: "为什么高贝塔（高系统风险）公司的财务困境成本现值通常更高？",
        options: [
          "因为高贝塔公司债务利率较低",
          "因为财务困境主要在经济衰退时发生，具有负贝塔，折现率低于无风险利率，导致现值更大",
          "因为高贝塔公司无法享受利息税盾",
          "因为破产法不保护高贝塔公司"
        ],
        answer: 1,
        explanation: "财务困境成本在经济差时发生，与市场走势负相关（负贝塔）。公司本身贝塔越高，经济衰退时越容易破产，困境成本的负贝塔绝对值越大、折现率越低，从而 PV(困境成本) 越高！"
      },
      {
        q: "根据柠檬原理与信息不对称理论，一家公司宣告增发新股（SEO）时，市场股价通常如何反应？",
        options: [
          "立即上涨，因为公司拿到了新资金",
          "毫无反应，因为买卖股票是零 NPV 交易",
          "立即下跌，因为投资者推测管理层认为当前股价被高估",
          "先涨后跌，取决于承销商规模"
        ],
        answer: 2,
        explanation: "管理层只有在认为股票市价高于内在价值时才愿卖新股。理性的投资者据此向下修正估值，导致发股公告日股价立即下跌。"
      }
    ]
  },

  /* ==================== 第8讲 ==================== */
  {
    id: "l8",
    num: "08",
    shortTitle: "分红与股利政策",
    title: "第8讲 分红：股利政策、股票回购、税收之谜与信号理论",
    teacher: "李怡宗 教授 · Ch.17",
    priority: "核心精学 · 必考计算+理论",
    summary: "理清分红四大日期、现金股利 vs 股票回购在完美市场的等价性（MM股利无关论）、实际股息税率公式与中国红利税、留存现金权衡，以及 Lintner 股息平滑与信号作用。",
    tags: ["MM股利无关", "分红vs回购", "实际股息税率", "股息之谜", "顾客效应", "股息平滑"],
    intuition: `
      <p><strong>零基础秒懂分红：</strong>公司账上躺着一笔多余的现金，怎么还给股东？两条主流路子：<strong>发红利（现金股息）</strong>，或者<strong>去二级市场买回自家股票（股票回购）</strong>。</p>
      <p>很多人以为“高分红的股票更值钱”，或者“回购一定推高股价”。但 <strong>MM 股利无关论</strong>告诉我们：在没有税和摩擦的完美市场里，分红就像把钱从你的<strong>左口袋（公司账上）挪到右口袋（你个人钱包）</strong>！发完 2 元股息，股价立刻除息跌 2 元，你的总财富一分没变。现实中分红政策之所以重要，全是因为<strong>税率差异、代理成本和信息信号</strong>！</p>
    `,
    sections: [
      {
        id: "l8-s1",
        title: "一、分红核心术语、四大关键日期与股票回购方式",
        content: `
          <h3>1. 现金分红时间轴（必背顺序！）</h3>
          <p><strong>① 股息宣告日</strong>（董事会公告方案，后需股东大会通过）→ <strong>② 股权登记日</strong>（收盘前持股才享有本次分红）→ <strong>③ 除权除息日</strong>（这一天及以后买入不再享有本次分红，股价开盘自然向下除息；<strong>沪深A股中，股权登记日是除权除息日的前一个交易日</strong>）→ <strong>④ 付息日</strong>（现金实际到账）。</p>
          <h3>2. 常见分红与资本返还形式对比</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>概念</th><th>含义与特征</th></tr></thead>
              <tbody>
                <tr><td><strong>特别股息 (Special Dividend)</strong></td><td>一次性、非经常性大额分红（常在赚取异常高额收益时发放）。</td></tr>
                <tr><td><strong>资本返还 / 清算股息</strong></td><td>不是从当期利润/留存收益分，而是从资产变现/公司清算中返还本金给股东。</td></tr>
                <tr><td><strong>股票股息 vs 股票分割</strong></td><td>两者都不发出现金、只增加总股数：<strong>股票股息</strong>面额不变、股数增加；<strong>股票分割（拆股）</strong>相当于大额股票股息，面额减少、股数增加，主要目的是降低单股价提升流动性。</td></tr>
                <tr><td><strong>股票回购（三种方式）</strong></td><td>① <strong>场内公开收购</strong>（最主要形式）；② <strong>场外协议收购</strong>（与特定股东定向协商）；③ <strong>要约收购（Tender Offer）</strong>（向全体股东公开出价，常采用<strong>荷兰式拍卖</strong>）。</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "l8-s2",
        title: "二、完美市场下的分红 vs 回购：MM 股利无关理论",
        content: `
          <div class="formula-box">
            <div class="formula-label">MM 股利无关理论（Modigliani & Miller, 1961）</div>
            <div class="formula-math cloze-target">$$P_{\\text{cum}} = P_{\\text{ex}} + Div \\quad \\text{（完美市场中，只要投资政策不变，分红、回购还是增发发高息均不影响初始股价）}$$</div>
          </div>
          <p><strong>为什么投资者不在乎？——“自制股利”（Homemade Dividend）：</strong></p>
          <ul>
            <li>如果公司选择<strong>回购</strong>而你想要现金，只需自己卖掉一小部分股票即可获得同等现金；</li>
            <li>如果公司<strong>发股息</strong>而你不想要现金，用收到的股息立刻买回公司股票即可！在完美市场买卖股票是 <strong>zero-NPV 交易</strong>。</li>
          </ul>
        `,
        examples: [
          {
            title: "课件原题 · A公司 2000万现金三大策略完整对比（必会计算！）",
            problem: "A公司无债务，rE = rU = 12%，当前流通股 1000 万股，账上多余现金 2000 万元；未来每年永续自由现金流 4800 万元全部分红。对比策略1（立刻发2000万股息）、策略2（2000万公开回购）、策略3（再发新股募2800万，当下发4800万高股息）三种情况下的含息股价！",
            solution: `
              <p><strong>策略 1（发股息 2000 万 = 每股 2 元）：</strong></p>
              <ul>
                <li>未来每年每股股息 $= 4800万 / 1000万 = 4.8$ 元；</li>
                <li>除息价 $P_{\\text{ex}} = \\frac{4.8}{12\\%} = \\mathbf{40\\text{ 元}}$；含息价 $P_{\\text{cum}} = 2 + 40 = \\mathbf{42\\text{ 元}}$（除息日股价正好跌 2 元！）。</li>
              </ul>
              <p><strong>策略 2（用 2000 万按 42 元回购）：</strong></p>
              <ul>
                <li>回购股数 $= 2000万 / 42 \\approx 47.6$ 万股 → 剩余股数 $= 952.4$ 万股；</li>
                <li>未来每年每股股息升至 $4800\\text{万} / 952.4\\text{万} = 5.04$ 元 → 回购后股价 $= \\frac{5.04}{12\\%} = \\mathbf{42\\text{ 元}}$（股价不变！）。</li>
              </ul>
              <p><strong>策略 3（当下硬发 4800 万高股息，缺口 2800 万发新股）：</strong></p>
              <ul>
                <li>按 42 元发新股 $2800\\text{万} / 42 \\approx 66.67$ 万股 → 总股数增至 $1066.67$ 万股；</li>
                <li>当期每股股息 $= 4800/1066.67 = 4.50$ 元，未来每股股息降为 $4800/1066.67 = 4.50$ 元；</li>
                <li>含息价 $= 4.50 + \\frac{4.50}{12\\%} = 4.50 + 37.50 = \\mathbf{42\\text{ 元}}$（依然纹丝不动！）。</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "l8-s3",
        title: "三、税收、股息之谜与实际股息税率",
        content: `
          <ul>
            <li><strong>股息之谜（Dividend Puzzle, Black 1976）：</strong>早期美国股息税率远高于资本利得税率（且资本利得税可通过长期持有推迟缴纳），按理说公司应该用回购代替分红，为何仍大量发股息？</li>
            <li><strong>中国税制实务（重点记忆！）：</strong>
              <ul>
                <li><strong>资本利得税：</strong>中国二级市场买卖股票<strong>不设资本利得税</strong>（$\\tau_g = 0$）。</li>
                <li><strong>股息红利个人所得税（差别化政策）：</strong>持股 <strong>≤ 1个月</strong>，全额按 <strong>20%</strong> 征税；持股 <strong>1个月至1年（含）</strong>，减半按 <strong>10%</strong> 征税；持股 <strong>超过1年</strong>，<strong>暂免征收（0%）</strong>！</li>
              </ul>
            </li>
          </ul>
          <div class="formula-box">
            <div class="formula-label">除息日无套利定价与实际股息税率 $\\tau_d^*$（必背公式！）</div>
            <div class="formula-math cloze-target">$$(P_{\\text{cum}} - P_{\\text{ex}})(1 - \\tau_g) = Div(1 - \\tau_d) \\implies P_{\\text{cum}} - P_{\\text{ex}} = Div(1 - \\tau_d^*), \\quad \\tau_d^* = \\frac{\\tau_d - \\tau_g}{1 - \\tau_g}$$</div>
            <div class="formula-note">推导直觉：除息前买、除息后卖，少掉的资本利得损失可抵扣资本利得税，净亏 $(P_{\\text{cum}}-P_{\\text{ex}})(1-\\tau_g)$，必须恰好等于税后股息 $Div(1-\\tau_d)$。当 $\\tau_d > \\tau_g$ 时，除息跌幅<strong>小于</strong>股息额。</div>
          </div>
          <ul>
            <li><strong>顾客效应（Clientele Effect）：</strong>不同投资者税率不同（如免税养老金/长期持股人 $\\tau_d^* \\le 0$ 偏好高股息；高税率短线客偏好回购低股息），公司通过特定股息政策吸引匹配人群。</li>
            <li><strong>股息捕获理论（Dividend-Capture Theory）：</strong>免税机构会在除息日前突击买入、拿完股息立刻卖出（导致除息日前后成交量暴增，如课件 Value Line 案例）。</li>
          </ul>
        `
      },
      {
        id: "l8-s4",
        title: "四、派发 vs 留存现金的权衡 & 信号理论",
        content: `
          <h3>1. 完美市场 vs 不完美市场下：留存现金好不好？</h3>
          <p><strong>完美市场：</strong>投完所有 $NPV>0$ 项目后，闲钱买金融证券是零 NPV 交易，留存与派发无关。</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>不完美市场下留存现金的【缺点】</th><th>不完美市场下留存现金的【优点】</th></tr></thead>
              <tbody>
                <tr>
                  <td>① <strong>税收劣势 / 减少税盾：</strong>公司拿现金去投资利息要交公司税，且现金等于负杠杆、削弱债务税盾。<br/>② <strong>代理成本：</strong>闲钱太多诱发高管乱并购、过度在职消费；且现金保护债权人（反资产替代），甚至招致工会/政府觊觎。</td>
                  <td>① <strong>防范财务困境、抓投资机会：</strong>预防未来现金流短缺，不错过 $NPV>0$ 项目。<br/>② <strong>省去外部融资成本：</strong>避免发新股的承销费和柠檬逆向选择折价。<br/>③ <strong>降低净杠杆：</strong>避免触碰债务限制性条款。</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>2. 信息不对称下的信号作用</h3>
          <ul>
            <li><strong>股息平滑（Dividend Smoothing, Lintner 1956）：</strong>公司极少变动股息，股息波动远小于盈利波动；<strong>常涨息、极少减息</strong>（只有确信盈利长期可持续才加息，减息是最后手段）。</li>
            <li><strong>股息信号的“两面性”（易考辨析！）：</strong>
              <ul>
                <li><strong>主流正面解读：</strong>加息传递“未来现金流强劲”的信心；减息则是严重利空，且<strong>减息的负面市场冲击远大于加息的正面冲击</strong>。</li>
                <li><strong>反转解读：</strong>有时加息反而暗示<strong>缺乏好投资机会（成长见顶）</strong>；削减股息若是为了投资超高 NPV 新项目，股价反而可能上涨！</li>
              </ul>
            </li>
            <li><strong>回购的信号作用：</strong>回购不做平滑且公告无强制约束力，日常信号弱于股息；但回购是<strong>“管理层认为自家股价被低估”的极可靠信号</strong>（若高估还回购，等于拿老股东的钱买贵货，是负 NPV 交易）。</li>
          </ul>
        `
      }
    ],
    quickChecks: [
      {
        q: "某投资者面临股息税率 τd = 20%，资本利得税率 τg = 10%。根据无套利关系，其实际股息税率 τd* 为多少？若发放 1 元股息，除息日股价理论下跌多少？",
        options: [
          "τd* = 10%，股价跌 0.90 元",
          "τd* = 11.11%，股价跌 0.8889 元",
          "τd* = 20%，股价跌 0.80 元",
          "τd* = 30%，股价跌 0.70 元"
        ],
        answer: 1,
        explanation: "τd* = (τd - τg) / (1 - τg) = (0.20 - 0.10) / (1 - 0.10) = 0.10 / 0.90 = 11.11%。股价理论下跌 Div × (1 - τd*) = 1 × (8/9) ≈ 0.8889 元。"
      }
    ]
  },

  /* ==================== 第9讲 ==================== */
  {
    id: "l9",
    num: "09",
    shortTitle: "上市 IPO、SPAC 与增发",
    title: "第9讲 上市：VC融资估值、IPO机制与四大之谜、SPAC及SEO",
    teacher: "李怡宗 教授 · Ch.23 + 中国A股上市制度实务",
    priority: "核心精学 · 必考计算+机制",
    summary: "从创业第一轮融资（Pre/Post-money估值）一路讲到敲钟上市：承销方式、拍卖式IPO、注册制 vs 核准制、绿鞋护盘、IPO四大之谜与赢者诅咒、SPAC拆解、SEO配股计算与中国各板块上市标准。",
    tags: ["Pre/Post估值", "绿鞋条款", "赢者诅咒", "IPO四大之谜", "SPAC", "配股SEO"],
    labId: "lab-vc",
    intuition: `
      <p><strong>零基础串起一家企业的成长融资路：</strong></p>
      <p>创始人自掏腰包 → <strong>天使投资</strong> → <strong>风险投资 VC</strong>（A/B/C轮，常拿<strong>可转换优先股</strong>，LP出钱、GP管理收“2%管理费+20%超额分成”）→ <strong>首次公开发行 IPO</strong>（把股票卖给公众，换来流动性与融资通道，但也要承受股权分散、信息披露与 7% 承销费）→ 上市后再缺钱就做 <strong>SEO 股票增发</strong>！</p>
    `,
    sections: [
      {
        id: "l9-s1",
        title: "一、未上市公司股权融资与 Pre/Post-Money 估值",
        content: `
          <h3>1. 六大资金来源速记</h3>
          <p>① <strong>天使投资者</strong>（富裕个人）；② <strong>VC 风险投资</strong>（有限合伙制，LP分散风险、GP收 <strong>1.5%–2.5% 管理费 + 20% 业绩分成</strong>）；③ <strong>PE 私募股权</strong>（投成熟企业或 LBO 私有化）；④ <strong>机构投资者</strong>（养老金/保险/捐赠基金，常作 LP）；⑤ <strong>公司投资者</strong>（CVC/战略投资）；⑥ <strong>中国政府出资基金</strong>（引导基金/产业基金，政策目标优先、负面清单刚性、不得保本保收益）。</p>
          <p><strong>VC 最常用的证券：可转换优先股（Convertible Preferred Stock）</strong>——公司差时享有优先清偿权保护本金，公司上市暴涨时转为普通股分享暴利！</p>
          <h3>2. 各轮融资估值核心公式（必考计算！）</h3>
          <div class="formula-box">
            <div class="formula-label">融资前估值 vs 融资后估值（式 23.1）</div>
            <div class="formula-math cloze-target">$$\\text{融资后估值 (Post-money)} = \\text{融资前估值 (Pre-money)} + \\text{本轮投入资金}$$</div>
            <div class="formula-note">
              • 新投资者持股比例 $= \\frac{\\text{投入资金}}{\\text{融资后估值}}$；<br/>
              • 本轮每股发行价 $= \\frac{\\text{融资前估值}}{\\text{本轮融资前原有总股数}} = \\frac{\\text{融资后估值}}{\\text{融资后总股数}}$。
            </div>
          </div>
          <p><strong>私募退出策略（Exit）：</strong>IPO上市、并购出售（最常见）、股权转让/回购、破产清算。</p>
        `,
        examples: [
          {
            title: "课件原题 · 例 23.1：VC 融资后各方股权与估值计算",
            problem: "你创立公司持有 150 万股，天使持有 50 万股（共 200 万股）。现 VC 愿投 600 万美元，对应融资后估值 1000 万美元。求 VC 持股比例、每股价格、新增股数、你的持股比例及身家！",
            solution: `
              <ul>
                <li>VC 持股比例 $= 600 / 1000 = \\mathbf{60\\%}$；</li>
                <li>融资前估值 $= 1000 - 600 = \\mathbf{400\\text{ 万美元}}$；</li>
                <li>每股发行价 $= 400\\text{万} / 200\\text{万股} = \\mathbf{\\$2/\\text{股}}$ → VC 获发新股 $600/2 = \\mathbf{300\\text{ 万股}}$；</li>
                <li>融后总股本 $= 200 + 300 = 500$ 万股 → 你的持股比例 $= 150/500 = \\mathbf{30\\%}$，估值 $= 150\\text{万} \\times \\$2 = \\mathbf{300\\text{ 万美元}}$。</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "l9-s2",
        title: "二、IPO 发行方式、审核制度与承销商护盘机制（绿鞋）",
        content: `
          <ul>
            <li><strong>上市利弊：</strong>【利】流动性强（私募退出/分散风险）、公开融资渠道广、提升声望；【弊】股权分散削弱监督、高昂合规与信息披露成本（如 SOX）、直接发行费高。</li>
            <li><strong>首次发行（Primary Offering，发新股募资进公司）vs 二次发行（Secondary Offering，老股东卖老股钱归老股东）。</strong></li>
            <li><strong>三种承销方式：</strong>
              <ul>
                <li><strong>尽力代销（Best-efforts）：</strong>承销商不兜底，常带“非全即不（All-or-none）”条款（多用于小 IPO）。</li>
                <li><strong>全额包销（Firm Commitment）：</strong>主流方式，承销商买断包销、承担破发滞销风险，收取约 <strong>7% 承销价差</strong>。</li>
                <li><strong>拍卖式 IPO（Auction IPO，荷兰式统一出清价）：</strong>所有中标人统一按“刚好卖完发行股数的最高出价”成交！（例 23.2 阿什顿发 90 万股：<span class='cur'>$</span>10 累计 17.5万、<span class='cur'>$</span>9.75 累计 37.5万、<span class='cur'>$</span>9.50 累计 65万、<strong><span class='cur'>$</span>9.25 累计 92.5万 ≥ 90万 → 发行价定为 <span class='cur'>$</span>9.25！</strong>）</li>
              </ul>
            </li>
            <li><strong>注册制 vs 核准制：</strong>注册制重<strong>形式审查与充分信息披露</strong>（不对投资价值背书，美/日/中国全面注册制方向）；核准制重<strong>实质性审查与行政审批</strong>（监管判断是否达标）。</li>
            <li><strong>承销商关键工具：</strong>
              <ul>
                <li><strong>文件与定价：</strong>临时招股书（<strong>红鲱鱼 Red Herring</strong>，不含发行价）→ <strong>路演（Road Show）</strong>→ <strong>询价圈购（Book Building）</strong>→ 正式招股书；估值常用 DCF 和可比公司乘数法（注意：承销商往往挑高估值同行，忽略最差同行）。</li>
                <li><strong>绿鞋条款（Green-shoe / 超额配售选择权，高频考点！）：</strong>允许主承销商按发行价<strong>超额发售不超过 15%</strong> 的股份（相当于先卖空 15%），上市后 30 日内：
                  <ul>
                    <li>若<strong>股价大涨</strong>：执行绿鞋，向公司按发行价增发 15% 股票平掉空头；</li>
                    <li>若<strong>跌破发行价（破发）</strong>：不向公司增发，直接拿超售收到的现金在<strong>二级市场低价买回股票护盘</strong>并平掉空头！</li>
                  </ul>
                </li>
                <li><strong>静默期（IPO后40天）</strong>后投行发研报；<strong>锁定期（Lockup，通常180天）</strong>限制原股东减持。</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "l9-s3",
        title: "三、IPO 四大之谜（IPO Puzzles）与赢者诅咒",
        content: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>IPO 之谜</th><th>经验事实与核心解释</th></tr></thead>
              <tbody>
                <tr><td><strong>1. IPO 首日折价<br/>(Underpricing)</strong></td><td>美国首日均涨约 18.3%（75%上涨），公司相当于“把钱留在桌面上”（原股东买单）。<br/>解释：① <strong>赢者诅咒（Winner's Curse）</strong>（热股抢不到、破发股全中签，为了吸引不知情散户继续参与，承销商必须系统性折价）；② <strong>市场反馈假说</strong>（给机构折价换取真实估值信息）；③ <strong>规避诉讼与好印象</strong>；④ 承销商降低包销风险。</td></tr>
                <tr><td><strong>2. 发行周期性</strong></td><td>牛市/经济好时 IPO 井喷，熊市几乎干涸（企业择时上市）。</td></tr>
                <tr><td><strong>3. 发行成本高且刚性</strong></td><td>美国 IPO 承销价差集中在 <strong>7%</strong>，且不随融资规模扩大而下降（规模不敏感）。</td></tr>
                <tr><td><strong>4. 长期业绩差（3–5年）</strong></td><td>新股上市 3–5 年普遍跑输同行。原因：① 悲观者无法做空，首日由最乐观者定价，随后悲观观点显现；② 概念炒作消退；③ 管理层在高估顶峰择时上市。</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examples: [
          {
            title: "课件原题 · 例 23.4：赢者诅咒数值计算（必会！）",
            problem: "每单申购 2000 股（发行价 <span class='cur'>$</span>15）。80% 的 IPO 很热门（超额认购 16:1，你只中签 1/16，首日大涨 +20%）；20% 的 IPO 遇冷（100% 满足你的订单，首日破发 -5%）。求 IPO 平均首日涨幅和你的实际平均利润！",
            solution: `
              <p><strong>1. 名义平均首日折价：</strong>$0.8 \\times 20\\% + 0.2 \\times (-5\\%) = \\mathbf{+15\\%}$（看起来很暴利！）。</p>
              <p><strong>2. 你的真实期望利润：</strong></p>
              <ul>
                <li>热门时（80%）：只分到 $2000/16 = 125$ 股，赚 $125 \\times 15 \\times 20\\% = +\\$375$；</li>
                <li>遇冷时（20%）：全额分到 $2000$ 股，亏 $2000 \\times 15 \\times (-5\\%) = -\\$1500$；</li>
                <li>期望利润 $= 0.8 \\times 375 + 0.2 \\times (-1500) = 300 - 300 = \\mathbf{\\$0}$！（正好盈亏平衡！若折价低于 15%，不知情投资者就会亏钱离场。）</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "l9-s4",
        title: "四、SPAC 上市、股票增发（SEO）与 A 股各板块标准",
        content: `
          <h3>1. SPAC（特殊目的收购公司 / 空白支票壳公司）</h3>
          <ul>
            <li><strong>运作流程：</strong>发起人先 IPO 成立壳公司（每单位 <span class='cur'>$</span>10 = 1股普通股 + 部分行权价 <span class='cur'>$</span>11.5 的认股权证），钱存信托，限期 <strong>18–24 个月</strong>寻找目标公司合并（<strong>De-SPAC</strong>，常配套 <strong>PIPE 定增</strong>）；合并成功时发起人白拿 <strong>20% 干股（Promote）</strong>；若投资者不满可在合并前按 <span class='cur'>$</span>10 赎回股份但保留权证。</li>
            <li><strong>真相与绩效（Gahng et al., 2021）：</strong>SPAC 看似快且省事，实则因 20% 干股和权证稀释，<strong>总成本中位数高达 14.6%</strong>（远高于传统 IPO 的 3.2%！），且合并后平均每年跑输市场 25%。</li>
          </ul>
          <h3>2. 股票增发（SEO：Seasoned Equity Offering）</h3>
          <ul>
            <li><strong>两种发行方式：</strong>① <strong>现金发行（Cash Offer）</strong>面向全市场；② <strong>配股发行（Rights Offer）</strong>仅面向老股东，<strong>能保护老股东免受低价增发稀释</strong>（例 23.5：只要所有老股东行权，无论配股价定 <span class='cur'>$</span>8 发 2500 万股还是定 <span class='cur'>$</span>5 发 4000 万股，都能募到同样 2 亿美元，老股东总财富完全一致！）。</li>
            <li><strong>市场反应与成本：</strong>SEO 宣告日股价通常下跌（逆向选择），承销费约 5%（配股成本更低）。</li>
          </ul>
          <h3>3. 中国 A 股主要板块上市标准速览（2024–2026最新规则）</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>板块</th><th>定位与核心第一套/代表标准</th></tr></thead>
              <tbody>
                <tr><td><strong>沪深主板</strong></td><td>大盘蓝筹成熟企业：3年净利润均为正且累计 ≥2亿、最近1年 ≥1亿、3年现金流累计 ≥2亿或营收 ≥15亿（或市值≥50亿/100亿配高营收）。</td></tr>
                <tr><td><strong>科创板</strong></td><td>硬科技企业（5套标准）：第一套市值≥10亿+盈利；第五套允许<strong>未盈利</strong>硬科技/医药（市值≥40亿+核心产品二期临床）。</td></tr>
                <tr><td><strong>创业板</strong></td><td>成长创新企业：第一套2年盈利累计≥1亿且近1年≥6000万；<strong>2026年新增第四套标准</strong>允许未盈利新兴/未来产业企业（市值≥30/40亿+高增速或高研发，简称加“U”）。</td></tr>
                <tr><td><strong>北交所</strong></td><td>创新型中小企业：市值门槛低至 2 亿（配净利≥1500万/2500万与 ROE≥8%）。</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    quickChecks: [
      {
        q: "如果某新股在 IPO 上市首日跌破发行价（破发），拥有“绿鞋条款（超额配售选择权）”的主承销商应当如何操作？",
        options: [
          "执行绿鞋条款，要求发行人按发行价额外增发 15% 股票",
          "不执行绿鞋增发，改用超额配售所得资金在二级市场回购股票以稳定股价并平掉空头",
          "立刻取消此次 IPO 并退还所有认购资金",
          "提高锁定期至 360 天"
        ],
        answer: 1,
        explanation: "破发时二级市场价格低于发行价，承销商直接从二级市场低价买回之前超额卖出的 15% 股票，既托住了股价，又低价平仓赚了差价（不会傻傻地按更高发行价向公司增发）。"
      }
    ]
  }
);
