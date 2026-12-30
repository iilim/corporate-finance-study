/* ============================================================
   5 大交互式可视化金融计算实验室（纯原生 SVG + JS，零依赖）
   1. lab-mm          : 第7讲 MM定理与权衡理论交互实验室
   2. lab-vc          : 第9讲 VC融资估值与股权稀释模拟器
   3. lab-ma          : 第11讲 并购换股比例与协同效应计算器
   4. lab-option      : 第12讲 金融期权损益图 + 二叉树 & BSM 定价器
   5. lab-real-option : 第13讲 实物期权二叉树对比器 (Airbus & FR II)
   ============================================================ */
window.CF_LABS = (function () {
  function normCDF(x) {
    // Abramowitz & Stegun high-accuracy normal CDF
    const sign = x < 0 ? -1 : 1;
    const z = Math.abs(x) / Math.sqrt(2);
    const t = 1 / (1 + 0.3275911 * z);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429;
    const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-z * z);
    return 0.5 * (1 + sign * erf);
  }

  /* ---------- 1. MM定理 & 权衡理论交互实验室 (L7) ---------- */
  function renderMMLab(container) {
    container.innerHTML = `
      <div class="lab-panel" id="lab-mm-root">
        <div class="lab-header">
          <h3>🧪 实验室 1：MM 定理（无税 vs 有税）与权衡理论最优杠杆</h3>
          <span class="badge badge-crimson">第7讲交互实验</span>
        </div>
        <div class="lab-controls">
          <div class="ctrl-field">
            <label>目标负债率 D/V <span class="val" id="mm-dv-val">40%</span></label>
            <input type="range" id="mm-dv" min="0" max="85" step="5" value="40" />
          </div>
          <div class="ctrl-field">
            <label>无杠杆成本 rU <span class="val" id="mm-ru-val">10.0%</span></label>
            <input type="range" id="mm-ru" min="6" max="16" step="0.5" value="10" />
          </div>
          <div class="ctrl-field">
            <label>债务成本 rD <span class="val" id="mm-rd-val">5.0%</span></label>
            <input type="range" id="mm-rd" min="2" max="10" step="0.5" value="5" />
          </div>
          <div class="ctrl-field">
            <label>企业税率 τC <span class="val" id="mm-tc-val">25%</span></label>
            <input type="range" id="mm-tc" min="0" max="40" step="5" value="25" />
          </div>
          <div class="ctrl-field">
            <label>困境成本强度 <span class="val" id="mm-dc-val">中等</span></label>
            <input type="range" id="mm-dc" min="1" max="5" step="1" value="3" />
          </div>
        </div>
        <div class="lab-kpis" id="mm-kpis"></div>
        <div class="grid-2">
          <div class="svg-chart-wrap" id="mm-chart-wacc"></div>
          <div class="svg-chart-wrap" id="mm-chart-tradeoff"></div>
        </div>
      </div>
    `;

    const els = {
      dv: container.querySelector("#mm-dv"),
      ru: container.querySelector("#mm-ru"),
      rd: container.querySelector("#mm-rd"),
      tc: container.querySelector("#mm-tc"),
      dc: container.querySelector("#mm-dc"),
    };

    const dcLabels = { 1: "极低(公用事业)", 2: "较低(地产)", 3: "中等(制造业)", 4: "较高(消费)", 5: "极高(研发科技)" };

    function update() {
      const d = Number(els.dv.value) / 100;
      const rU = Number(els.ru.value) / 100;
      const rD = Math.min(Number(els.rd.value) / 100, rU - 0.005);
      const tc = Number(els.tc.value) / 100;
      const dcLvl = Number(els.dc.value);
      const dcCoef = [0, 0.08, 0.16, 0.28, 0.48, 0.78][dcLvl];

      container.querySelector("#mm-dv-val").textContent = `${Math.round(d * 100)}%`;
      container.querySelector("#mm-ru-val").textContent = `${(rU * 100).toFixed(1)}%`;
      container.querySelector("#mm-rd-val").textContent = `${(rD * 100).toFixed(1)}%`;
      container.querySelector("#mm-tc-val").textContent = `${Math.round(tc * 100)}%`;
      container.querySelector("#mm-dc-val").textContent = dcLabels[dcLvl];

      const de = d / Math.max(0.01, 1 - d);
      const rE = rU + de * (rU - rD);
      const waccPre = rU;
      const waccAfter = rU - d * tc * rD;

      // Trade-off value (VU = 100)
      const VU = 100;
      const calcTradeoff = (x) => {
        const ts = VU * tc * x * 0.95; // permanent-like tax shield scaled
        const distress = VU * dcCoef * Math.pow(x, 3.1);
        return { vl: VU + ts - distress, ts, distress, pureTax: VU + ts };
      };
      const cur = calcTradeoff(d);
      let optX = 0, optV = VU;
      for (let i = 0; i <= 85; i++) {
        const x = i / 100;
        const v = calcTradeoff(x).vl;
        if (v > optV) { optV = v; optX = x; }
      }

      container.querySelector("#mm-kpis").innerHTML = `
        <div class="kpi-box"><div class="kpi-label">杠杆股权成本 rE</div><div class="kpi-val">${(rE * 100).toFixed(2)}%</div></div>
        <div class="kpi-box"><div class="kpi-label">无税 WACC（恒定=rU）</div><div class="kpi-val">${(waccPre * 100).toFixed(2)}%</div></div>
        <div class="kpi-box"><div class="kpi-label">有税 WACC（含税盾）</div><div class="kpi-val pos">${(waccAfter * 100).toFixed(2)}%</div></div>
        <div class="kpi-box"><div class="kpi-label">当前权衡企业价值 (VU=100)</div><div class="kpi-val ${cur.vl >= 100 ? "pos" : "neg"}">${cur.vl.toFixed(1)}</div></div>
        <div class="kpi-box"><div class="kpi-label">理论最优负债率 D*/V</div><div class="kpi-val pos">${Math.round(optX * 100)}%</div></div>
      `;

      // Chart 1: rE, rU, WACC vs D/V
      const W = 420, H = 240, pad = { l: 46, r: 18, t: 28, b: 36 };
      const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
      const maxY = Math.max(0.32, rU + 2.8 * (rU - rD));
      const sx = (x) => pad.l + (x / 0.85) * iw;
      const sy = (y) => pad.t + ih - (Math.min(y, maxY) / maxY) * ih;

      let pRe = "", pWaccA = "";
      for (let i = 0; i <= 85; i += 2) {
        const x = i / 100;
        const re_i = rU + (x / Math.max(0.05, 1 - x)) * (rU - rD);
        const wa_i = rU - x * tc * rD;
        pRe += `${i === 0 ? "M" : "L"}${sx(x).toFixed(1)},${sy(re_i).toFixed(1)} `;
        pWaccA += `${i === 0 ? "M" : "L"}${sx(x).toFixed(1)},${sy(wa_i).toFixed(1)} `;
      }

      container.querySelector("#mm-chart-wacc").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}">
          <text x="${pad.l}" y="16" font-size="12" font-weight="700" fill="currentColor">MM II：资本成本随负债率变化</text>
          <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${pad.t + ih}" stroke="var(--border-strong)" />
          <line x1="${pad.l}" y1="${pad.t + ih}" x2="${pad.l + iw}" y2="${pad.t + ih}" stroke="var(--border-strong)" />
          <line x1="${pad.l}" y1="${sy(rU)}" x2="${pad.l + iw}" y2="${sy(rU)}" stroke="#1b2e4b" stroke-width="2" stroke-dasharray="5,4" />
          <line x1="${pad.l}" y1="${sy(rD)}" x2="${pad.l + iw}" y2="${sy(rD)}" stroke="#768094" stroke-width="1.5" stroke-dasharray="3,3" />
          <path d="${pRe}" fill="none" stroke="var(--accent)" stroke-width="2.5" />
          <path d="${pWaccA}" fill="none" stroke="var(--emerald)" stroke-width="2.5" />
          <line x1="${sx(d)}" y1="${pad.t}" x2="${sx(d)}" y2="${pad.t + ih}" stroke="var(--amber)" stroke-dasharray="3,3" />
          <circle cx="${sx(d)}" cy="${sy(rE)}" r="4.5" fill="var(--accent)" />
          <circle cx="${sx(d)}" cy="${sy(waccAfter)}" r="4.5" fill="var(--emerald)" />
          <text x="${pad.l + iw - 4}" y="${sy(rU) - 5}" text-anchor="end" font-size="10.5" fill="var(--navy)">税前WACC=rU</text>
          <text x="${pad.l + iw - 4}" y="${sy(waccAfter) + 14}" text-anchor="end" font-size="10.5" fill="var(--emerald)">税后WACC</text>
          <text x="${pad.l + 8}" y="${pad.t + 16}" font-size="10.5" fill="var(--accent)">rE (杠杆股权成本)</text>
          <text x="${pad.l + iw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--text-muted)">负债率 D / V (0% → 85%)</text>
        </svg>
      `;

      // Chart 2: Trade-off VL vs D/V
      const minV = 75, maxV = 135;
      const sy2 = (v) => pad.t + ih - ((Math.max(minV, Math.min(maxV, v)) - minV) / (maxV - minV)) * ih;
      let pTax = "", pVL = "";
      for (let i = 0; i <= 85; i += 2) {
        const x = i / 100;
        const t = calcTradeoff(x);
        pTax += `${i === 0 ? "M" : "L"}${sx(x).toFixed(1)},${sy2(t.pureTax).toFixed(1)} `;
        pVL += `${i === 0 ? "M" : "L"}${sx(x).toFixed(1)},${sy2(t.vl).toFixed(1)} `;
      }

      container.querySelector("#mm-chart-tradeoff").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}">
          <text x="${pad.l}" y="16" font-size="12" font-weight="700" fill="currentColor">权衡理论：税盾收益 vs 财务困境成本</text>
          <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${pad.t + ih}" stroke="var(--border-strong)" />
          <line x1="${pad.l}" y1="${pad.t + ih}" x2="${pad.l + iw}" y2="${pad.t + ih}" stroke="var(--border-strong)" />
          <line x1="${pad.l}" y1="${sy2(100)}" x2="${pad.l + iw}" y2="${sy2(100)}" stroke="#768094" stroke-dasharray="4,4" />
          <path d="${pTax}" fill="none" stroke="var(--emerald)" stroke-width="1.8" stroke-dasharray="5,4" />
          <path d="${pVL}" fill="none" stroke="var(--accent)" stroke-width="2.8" />
          <circle cx="${sx(optX)}" cy="${sy2(optV)}" r="5.5" fill="var(--emerald)" stroke="#fff" stroke-width="1.5" />
          <circle cx="${sx(d)}" cy="${sy2(cur.vl)}" r="4.5" fill="var(--amber)" />
          <text x="${sx(optX)}" y="${sy2(optV) - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--emerald)">最优 D*=${Math.round(optX * 100)}%</text>
          <text x="${pad.l + 6}" y="${sy2(100) - 5}" font-size="10.5" fill="var(--text-muted)">VU=100 (无税MM)</text>
          <text x="${pad.l + iw - 4}" y="${pad.t + 16}" text-anchor="end" font-size="10.5" fill="var(--emerald)">纯税盾 VU+τD</text>
          <text x="${pad.l + iw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--text-muted)">负债率 D / V（绿点 = 价值最大化点）</text>
        </svg>
      `;
    }

    Object.values(els).forEach((el) => el.addEventListener("input", update));
    update();
  }

  /* ---------- 2. VC 融资估值与稀释模拟器 (L9) ---------- */
  function renderVCLab(container) {
    container.innerHTML = `
      <div class="lab-panel">
        <div class="lab-header">
          <h3>🧪 实验室 2：VC 融资前/后估值与股权稀释模拟器</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" id="vc-preset-1">加载例23.1</button>
            <button class="btn btn-outline btn-sm" id="vc-preset-2">加载替代示例23.1</button>
          </div>
        </div>
        <div class="lab-controls">
          <div class="ctrl-field"><label>创始人股数 (万股)</label><input type="number" id="vc-founder" value="150" min="1" step="10" /></div>
          <div class="ctrl-field"><label>天使股数 (万股)</label><input type="number" id="vc-angel" value="50" min="0" step="10" /></div>
          <div class="ctrl-field"><label>VC本轮投入 (万美元)</label><input type="number" id="vc-invest" value="600" min="10" step="50" /></div>
          <div class="ctrl-field"><label>融资后估值 Post (万美元)</label><input type="number" id="vc-post" value="1000" min="20" step="50" /></div>
        </div>
        <div class="lab-kpis" id="vc-kpis"></div>
        <div class="table-wrap" id="vc-table"></div>
      </div>
    `;

    const fEl = container.querySelector("#vc-founder");
    const aEl = container.querySelector("#vc-angel");
    const iEl = container.querySelector("#vc-invest");
    const pEl = container.querySelector("#vc-post");

    function update() {
      const f = Math.max(0, Number(fEl.value) || 0);
      const a = Math.max(0, Number(aEl.value) || 0);
      const inv = Math.max(0, Number(iEl.value) || 0);
      const post = Math.max(inv + 1, Number(pEl.value) || inv + 1);
      const pre = post - inv;
      const oldShares = Math.max(1, f + a);
      const price = pre / oldShares;
      const newShares = inv / price;
      const totalShares = oldShares + newShares;

      const fPct = (f / totalShares) * 100;
      const aPct = (a / totalShares) * 100;
      const vPct = (newShares / totalShares) * 100;

      container.querySelector("#vc-kpis").innerHTML = `
        <div class="kpi-box"><div class="kpi-label">融资前估值 Pre-money</div><div class="kpi-val">$${pre.toFixed(1)}万</div></div>
        <div class="kpi-box"><div class="kpi-label">本轮每股发行价</div><div class="kpi-val pos">$${price.toFixed(2)}</div></div>
        <div class="kpi-box"><div class="kpi-label">向 VC 新发股数</div><div class="kpi-val">${newShares.toFixed(1)}万股</div></div>
        <div class="kpi-box"><div class="kpi-label">创始人融后身家</div><div class="kpi-val pos">$${(f * price).toFixed(1)}万 (${fPct.toFixed(1)}%)</div></div>
      `;

      container.querySelector("#vc-table").innerHTML = `
        <table>
          <thead><tr><th>股东</th><th>持股数（万股）</th><th>融后股权占比</th><th>对应市值（万美元）</th></tr></thead>
          <tbody>
            <tr><td><strong>创始人</strong></td><td>${f.toFixed(1)}</td><td>${fPct.toFixed(2)}%</td><td>$${(f * price).toFixed(2)}</td></tr>
            <tr><td>天使投资者</td><td>${a.toFixed(1)}</td><td>${aPct.toFixed(2)}%</td><td>$${(a * price).toFixed(2)}</td></tr>
            <tr><td><strong>本轮 VC</strong></td><td>${newShares.toFixed(1)}</td><td><strong>${vPct.toFixed(2)}%</strong></td><td>$${inv.toFixed(2)}</td></tr>
            <tr><td><strong>合计</strong></td><td><strong>${totalShares.toFixed(1)}</strong></td><td><strong>100.00%</strong></td><td><strong>$${post.toFixed(2)}</strong></td></tr>
          </tbody>
        </table>
      `;
    }

    container.querySelector("#vc-preset-1").addEventListener("click", () => {
      fEl.value = 150; aEl.value = 50; iEl.value = 600; pEl.value = 1000; update();
    });
    container.querySelector("#vc-preset-2").addEventListener("click", () => {
      fEl.value = 100; aEl.value = 75; iEl.value = 200; pEl.value = 375; update();
    });
    [fEl, aEl, iEl, pEl].forEach((el) => el.addEventListener("input", update));
    update();
  }

  /* ---------- 3. 并购换股与协同效应计算器 (L11) ---------- */
  function renderMALab(container) {
    container.innerHTML = `
      <div class="lab-panel">
        <div class="lab-header">
          <h3>🧪 实验室 3：并购换股比例与最小协同效应计算器</h3>
          <button class="btn btn-outline btn-sm" id="ma-preset-haiguang">加载2025海光×中科曙光真题</button>
        </div>
        <div class="lab-controls">
          <div class="ctrl-field"><label>收购方原价 PA (元)</label><input type="number" id="ma-pa" value="143.46" step="0.5" /></div>
          <div class="ctrl-field"><label>目标方原价 PT (元)</label><input type="number" id="ma-pt" value="72.05" step="0.5" /></div>
          <div class="ctrl-field"><label>目标方总股本 NT (亿股)</label><input type="number" id="ma-nt" value="14.6312" step="0.1" /></div>
          <div class="ctrl-field"><label>实际换股比例 (1目标换几收购)</label><input type="number" id="ma-ratio" value="0.5525" step="0.01" /></div>
          <div class="ctrl-field"><label>你预估的协同效应 S (亿元)</label><input type="number" id="ma-syn" value="150" step="10" /></div>
        </div>
        <div class="lab-kpis" id="ma-kpis"></div>
        <div id="ma-verdict" class="callout callout-tip" style="margin:0;"></div>
      </div>
    `;

    const els = {
      pa: container.querySelector("#ma-pa"),
      pt: container.querySelector("#ma-pt"),
      nt: container.querySelector("#ma-nt"),
      ratio: container.querySelector("#ma-ratio"),
      syn: container.querySelector("#ma-syn"),
    };

    function update() {
      const PA = Math.max(0.01, Number(els.pa.value) || 1);
      const PT = Math.max(0.01, Number(els.pt.value) || 1);
      const NT = Math.max(0.01, Number(els.nt.value) || 1);
      const ratio = Math.max(0.0001, Number(els.ratio.value) || 0.01);
      const S = Math.max(0, Number(els.syn.value) || 0);

      const T = PT * NT;
      const impliedOffer = ratio * PA;
      const premiumPct = ((impliedOffer - PT) / PT) * 100;
      const minS = T * (ratio * PA / PT - 1);
      const maxRatio = (PT / PA) * (1 + S / T);
      const isPositive = ratio < maxRatio;

      container.querySelector("#ma-kpis").innerHTML = `
        <div class="kpi-box"><div class="kpi-label">目标公司原市值 T</div><div class="kpi-val">${T.toFixed(2)} 亿</div></div>
        <div class="kpi-box"><div class="kpi-label">隐含收购报价 / 溢价</div><div class="kpi-val">${impliedOffer.toFixed(2)}元 (${premiumPct >= 0 ? "+" : ""}${premiumPct.toFixed(2)}%)</div></div>
        <div class="kpi-box"><div class="kpi-label">收支平衡最小协同效应 Smin</div><div class="kpi-val ${minS > 0 ? "neg" : "pos"}">${minS.toFixed(2)} 亿</div></div>
        <div class="kpi-box"><div class="kpi-label">给定S下的最高换股比例</div><div class="kpi-val pos">${maxRatio.toFixed(4)}</div></div>
      `;

      const vEl = container.querySelector("#ma-verdict");
      vEl.className = `callout ${isPositive ? "callout-tip" : "callout-exam"}`;
      vEl.innerHTML = `
        <div class="callout-title">${isPositive ? "✅ 对收购方为正 NPV 交易！" : "❌ 对收购方为负 NPV（出价过高）！"}</div>
        <p style="margin:0;">当前换股比例 <strong>${ratio.toFixed(4)}</strong> ${isPositive ? "<" : "≥"} 允许上限 <strong>${maxRatio.toFixed(4)}</strong>。只要真实协同效应超过 <strong>${Math.max(0, minS).toFixed(2)} 亿元</strong>，收购方原股东的每股价值就会提升！</p>
      `;
    }

    container.querySelector("#ma-preset-haiguang").addEventListener("click", () => {
      els.pa.value = 143.46; els.pt.value = 72.05; els.nt.value = 14.6312; els.ratio.value = 0.5525; els.syn.value = 150; update();
    });
    Object.values(els).forEach((el) => el.addEventListener("input", update));
    update();
  }

  /* ---------- 4. 金融期权损益 + 二叉树 & BSM 联合实验室 (L12) ---------- */
  function renderOptionLab(container) {
    container.innerHTML = `
      <div class="lab-panel">
        <div class="lab-header">
          <h3>🧪 实验室 4：金融期权损益图、买卖权平价与 BSM / 两期二叉树定价</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" id="opt-preset-p64">加载第12讲 P64 两期树题</button>
            <button class="btn btn-outline btn-sm" id="opt-preset-bsm">加载标准 BSM 示例</button>
          </div>
        </div>
        <div class="lab-controls">
          <div class="ctrl-field"><label>当前股价 S0</label><input type="number" id="opt-s" value="74.07" step="1" /></div>
          <div class="ctrl-field"><label>行权价 K</label><input type="number" id="opt-k" value="90" step="1" /></div>
          <div class="ctrl-field"><label>每期无风险利率 rf (%)</label><input type="number" id="opt-r" value="5" step="0.5" /></div>
          <div class="ctrl-field"><label>二叉树上涨因子 u</label><input type="number" id="opt-u" value="1.35" step="0.05" /></div>
          <div class="ctrl-field"><label>二叉树下跌因子 d</label><input type="number" id="opt-d" value="0.45" step="0.05" /></div>
          <div class="ctrl-field"><label>BSM 年波动率 σ (%)</label><input type="number" id="opt-sig" value="40" step="5" /></div>
        </div>
        <div class="lab-kpis" id="opt-kpis"></div>
        <div class="grid-2">
          <div class="svg-chart-wrap" id="opt-payoff-svg"></div>
          <div class="svg-chart-wrap" id="opt-tree-svg"></div>
        </div>
      </div>
    `;

    const els = {
      s: container.querySelector("#opt-s"),
      k: container.querySelector("#opt-k"),
      r: container.querySelector("#opt-r"),
      u: container.querySelector("#opt-u"),
      d: container.querySelector("#opt-d"),
      sig: container.querySelector("#opt-sig"),
    };

    function update() {
      const S0 = Math.max(1, Number(els.s.value) || 50);
      const K = Math.max(1, Number(els.k.value) || 50);
      const rf = (Number(els.r.value) || 5) / 100;
      const u = Math.max(1.01, Number(els.u.value) || 1.2);
      const d = Math.min(0.99, Math.max(0.05, Number(els.d.value) || 0.8));
      const sig = Math.max(0.05, (Number(els.sig.value) || 30) / 100);

      // 2-step European Call & Put
      const pStar = (1 + rf - d) / (u - d);
      const validP = pStar >= 0 && pStar <= 1;
      const Su = S0 * u, Sd = S0 * d;
      const Suu = Su * u, Sud = Su * d, Sdd = Sd * d;
      const Cuu = Math.max(0, Suu - K), Cud = Math.max(0, Sud - K), Cdd = Math.max(0, Sdd - K);
      const Cu = (pStar * Cuu + (1 - pStar) * Cud) / (1 + rf);
      const Cd = (pStar * Cud + (1 - pStar) * Cdd) / (1 + rf);
      const C0 = (pStar * Cu + (1 - pStar) * Cd) / (1 + rf);
      const PVK2 = K / Math.pow(1 + rf, 2);
      const P0 = C0 + PVK2 - S0;

      // BSM (T = 2 years matching 2 steps)
      const T = 2;
      const PVK_bsm = K * Math.exp(-rf * T);
      const d1 = Math.log(S0 / PVK_bsm) / (sig * Math.sqrt(T)) + 0.5 * sig * Math.sqrt(T);
      const d2 = d1 - sig * Math.sqrt(T);
      const bsmCall = S0 * normCDF(d1) - PVK_bsm * normCDF(d2);
      const bsmPut = PVK_bsm * normCDF(-d2) - S0 * normCDF(-d1);

      container.querySelector("#opt-kpis").innerHTML = `
        <div class="kpi-box"><div class="kpi-label">风险中性概率 π*</div><div class="kpi-val">${validP ? (pStar * 100).toFixed(2) + "%" : "套利无效!"}</div></div>
        <div class="kpi-box"><div class="kpi-label">2期树 欧式看涨 c0</div><div class="kpi-val pos">${validP ? C0.toFixed(2) : "--"}</div></div>
        <div class="kpi-box"><div class="kpi-label">平价反推 欧式看跌 p0</div><div class="kpi-val">${validP ? P0.toFixed(2) : "--"}</div></div>
        <div class="kpi-box"><div class="kpi-label">BSM (T=2) Call / Put</div><div class="kpi-val">${bsmCall.toFixed(2)} / ${bsmPut.toFixed(2)}</div></div>
        <div class="kpi-box"><div class="kpi-label">BSM N(d1)=Δ / N(d2)</div><div class="kpi-val">${normCDF(d1).toFixed(3)} / ${normCDF(d2).toFixed(3)}</div></div>
      `;

      // Payoff diagram (Long Call & Long Put net profit at expiry)
      const W = 420, H = 240, pad = { l: 44, r: 16, t: 28, b: 34 };
      const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
      const maxS = K * 1.8;
      const minY = -Math.max(bsmCall, bsmPut, K * 0.25) * 1.4;
      const maxY = K * 0.85;
      const sx = (v) => pad.l + (v / maxS) * iw;
      const sy = (v) => pad.t + ih - ((Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * ih;

      let pCall = "", pPut = "";
      for (let i = 0; i <= 40; i++) {
        const st = (i / 40) * maxS;
        const callProf = Math.max(0, st - K) - bsmCall;
        const putProf = Math.max(0, K - st) - bsmPut;
        pCall += `${i === 0 ? "M" : "L"}${sx(st).toFixed(1)},${sy(callProf).toFixed(1)} `;
        pPut += `${i === 0 ? "M" : "L"}${sx(st).toFixed(1)},${sy(putProf).toFixed(1)} `;
      }

      container.querySelector("#opt-payoff-svg").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}">
          <text x="${pad.l}" y="16" font-size="12" font-weight="700" fill="currentColor">到期净损益图（买看涨 vs 买看跌）</text>
          <line x1="${pad.l}" y1="${sy(0)}" x2="${pad.l + iw}" y2="${sy(0)}" stroke="var(--border-strong)" stroke-dasharray="4,3" />
          <line x1="${sx(K)}" y1="${pad.t}" x2="${sx(K)}" y2="${pad.t + ih}" stroke="var(--border-strong)" stroke-dasharray="3,3" />
          <path d="${pCall}" fill="none" stroke="var(--emerald)" stroke-width="2.5" />
          <path d="${pPut}" fill="none" stroke="var(--accent)" stroke-width="2.5" />
          <text x="${sx(K) + 4}" y="${pad.t + 14}" font-size="10.5" fill="var(--text-muted)">K=${K}</text>
          <text x="${pad.l + iw - 4}" y="${pad.t + 16}" text-anchor="end" font-size="10.5" fill="var(--emerald)">Long Call (亏损封顶)</text>
          <text x="${pad.l + 6}" y="${pad.t + 16}" font-size="10.5" fill="var(--accent)">Long Put</text>
          <text x="${pad.l + iw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--text-muted)">到期股价 ST</text>
        </svg>
      `;

      // Binomial Tree SVG
      const TW = 420, TH = 240;
      const node = (x, y, sVal, cVal, highlight) => `
        <rect x="${x - 42}" y="${y - 20}" width="84" height="40" rx="8" fill="${highlight ? "var(--accent-soft)" : "var(--bg-elevated)"}" stroke="${highlight ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${highlight ? 2 : 1.2}" />
        <text x="${x}" y="${y - 4}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">S=${sVal.toFixed(1)}</text>
        <text x="${x}" y="${y + 12}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">c=${validP ? cVal.toFixed(2) : "--"}</text>
      `;
      container.querySelector("#opt-tree-svg").innerHTML = `
        <svg viewBox="0 0 ${TW} ${TH}">
          <text x="14" y="16" font-size="12" font-weight="700" fill="currentColor">两期二叉树逆向推导 (t=0 → t=1 → t=2)</text>
          <line x1="65" y1="126" x2="205" y2="74" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="65" y1="126" x2="205" y2="178" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="205" y1="74" x2="352" y2="48" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="205" y1="74" x2="352" y2="126" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="205" y1="178" x2="352" y2="126" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="205" y1="178" x2="352" y2="204" stroke="var(--border-strong)" stroke-width="1.5" />
          ${node(65, 126, S0, C0, true)}
          ${node(205, 74, Su, Cu, false)}
          ${node(205, 178, Sd, Cd, false)}
          ${node(352, 48, Suu, Cuu, Cuu > 0)}
          ${node(352, 126, Sud, Cud, Cud > 0)}
          ${node(352, 204, Sdd, Cdd, Cdd > 0)}
        </svg>
      `;
    }

    container.querySelector("#opt-preset-p64").addEventListener("click", () => {
      els.s.value = 74.07; els.k.value = 90; els.r.value = 5; els.u.value = 1.35; els.d.value = 0.45; els.sig.value = 55; update();
    });
    container.querySelector("#opt-preset-bsm").addEventListener("click", () => {
      els.s.value = 100; els.k.value = 100; els.r.value = 5; els.u.value = 1.25; els.d.value = 0.80; els.sig.value = 30; update();
    });
    Object.values(els).forEach((el) => el.addEventListener("input", update));
    update();
  }

  /* ---------- 5. 实物期权 Airbus 欧式 vs 美式二叉树对比器 (L13) ---------- */
  function renderRealOptionLab(container) {
    container.innerHTML = `
      <div class="lab-panel">
        <div class="lab-header">
          <h3>🧪 实验室 5：Airbus 放弃期权（欧式 vs 美式提前行权反转 NPV！）</h3>
          <span class="badge badge-emerald">第13讲留白大题交互演示</span>
        </div>
        <div class="lab-controls">
          <div class="ctrl-field"><label>放弃期权类型</label>
            <select id="ro-type">
              <option value="american" selected>美式放弃期权（第1或2年末可退股）</option>
              <option value="european">欧式放弃期权（仅第2年末可退股）</option>
            </select>
          </div>
          <div class="ctrl-field"><label>初始投资额 I ($m)</label><input type="number" id="ro-inv" value="53.5" step="0.5" /></div>
          <div class="ctrl-field"><label>项目无权现值 S0 ($m)</label><input type="number" id="ro-s0" value="50" step="1" /></div>
          <div class="ctrl-field"><label>回购兜底价 K ($m)</label><input type="number" id="ro-k" value="49" step="1" /></div>
          <div class="ctrl-field"><label>无风险利率 rf (%)</label><input type="number" id="ro-rf" value="5" step="0.5" /></div>
        </div>
        <div class="lab-kpis" id="ro-kpis"></div>
        <div class="svg-chart-wrap" id="ro-tree-svg"></div>
      </div>
    `;

    const els = {
      type: container.querySelector("#ro-type"),
      inv: container.querySelector("#ro-inv"),
      s0: container.querySelector("#ro-s0"),
      k: container.querySelector("#ro-k"),
      rf: container.querySelector("#ro-rf"),
    };

    function update() {
      const isAm = els.type.value === "american";
      const inv = Number(els.inv.value) || 53.5;
      const S0 = Number(els.s0.value) || 50;
      const K = Number(els.k.value) || 49;
      const rf = (Number(els.rf.value) || 5) / 100;
      const u = 1.25, d = 0.80;
      const p = (1 + rf - d) / (u - d);

      const Su = S0 * u, Sd = S0 * d;
      const Suu = Su * u, Sud = Su * d, Sdd = Sd * d;
      const Puu = Math.max(0, K - Suu), Pud = Math.max(0, K - Sud), Pdd = Math.max(0, K - Sdd);

      const Pu_hold = (p * Puu + (1 - p) * Pud) / (1 + rf);
      const Pd_hold = (p * Pud + (1 - p) * Pdd) / (1 + rf);
      const Pu_ex = Math.max(0, K - Su);
      const Pd_ex = Math.max(0, K - Sd);

      const Pu = isAm ? Math.max(Pu_hold, Pu_ex) : Pu_hold;
      const Pd = isAm ? Math.max(Pd_hold, Pd_ex) : Pd_hold;
      const earlyD = isAm && Pd_ex > Pd_hold;
      const P0_hold = (p * Pu + (1 - p) * Pd) / (1 + rf);
      const P0 = isAm ? Math.max(P0_hold, Math.max(0, K - S0)) : P0_hold;

      const staticNPV = S0 - inv;
      const totalNPV = staticNPV + P0;

      container.querySelector("#ro-kpis").innerHTML = `
        <div class="kpi-box"><div class="kpi-label">传统静态 NPV</div><div class="kpi-val ${staticNPV >= 0 ? "pos" : "neg"}">$${staticNPV.toFixed(2)}m</div></div>
        <div class="kpi-box"><div class="kpi-label">放弃期权价值 P0</div><div class="kpi-val pos">+$${P0.toFixed(3)}m</div></div>
        <div class="kpi-box"><div class="kpi-label">含权真实总 NPV</div><div class="kpi-val ${totalNPV >= 0 ? "pos" : "neg"}">${totalNPV >= 0 ? "+" : ""}$${totalNPV.toFixed(3)}m</div></div>
        <div class="kpi-box"><div class="kpi-label">最终投资决策</div><div class="kpi-val ${totalNPV >= 0 ? "pos" : "neg"}">${totalNPV >= 0 ? "✅ 接受投资" : "❌ 拒绝投资"}</div></div>
      `;

      const W = 720, H = 260;
      const box = (x, y, title, sVal, pVal, sub, hot) => `
        <rect x="${x - 76}" y="${y - 28}" width="152" height="56" rx="10"
          fill="${hot ? "var(--emerald-soft)" : "var(--bg-elevated)"}"
          stroke="${hot ? "var(--emerald)" : "var(--border-strong)"}" stroke-width="${hot ? 2.2 : 1.2}" />
        <text x="${x}" y="${y - 11}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${title} · S=$${sVal.toFixed(1)}m</text>
        <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="13" font-weight="700" fill="${hot ? "var(--emerald)" : "var(--accent)"}">Put = $${pVal.toFixed(3)}m</text>
        <text x="${x}" y="${y + 21}" text-anchor="middle" font-size="10" fill="var(--text-secondary)">${sub}</text>
      `;

      container.querySelector("#ro-tree-svg").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}">
          <line x1="105" y1="132" x2="350" y2="70" stroke="var(--border-strong)" stroke-width="1.8" />
          <line x1="105" y1="132" x2="350" y2="195" stroke="var(--border-strong)" stroke-width="1.8" />
          <line x1="350" y1="70" x2="610" y2="45" stroke="var(--border-strong)" stroke-width="1.8" />
          <line x1="350" y1="70" x2="610" y2="132" stroke="var(--border-strong)" stroke-width="1.8" />
          <line x1="350" y1="195" x2="610" y2="132" stroke="var(--border-strong)" stroke-width="1.8" />
          <line x1="350" y1="195" x2="610" y2="218" stroke="var(--border-strong)" stroke-width="1.8" />
          ${box(105, 132, "t=0", S0, P0, `π*=${(p * 100).toFixed(1)}%`, totalNPV >= 0)}
          ${box(350, 70, "t=1 (涨)", Su, Pu, "持有=0", false)}
          ${box(350, 195, "t=1 (跌)", Sd, Pd, earlyD ? `🔥提前行权 ${Pd_ex.toFixed(1)} > 持有 ${Pd_hold.toFixed(2)}!` : `继续持有=${Pd_hold.toFixed(3)}`, earlyD)}
          ${box(610, 45, "t=2 (uu)", Suu, Puu, "不放弃", false)}
          ${box(610, 132, "t=2 (ud)", Sud, Pud, Pud > 0 ? "到期放弃" : "不放弃", false)}
          ${box(610, 218, "t=2 (dd)", Sdd, Pdd, Pdd > 0 ? `到期放弃 ${K}-${Sdd.toFixed(1)}` : "不放弃", Pdd > 0)}
        </svg>
      `;
    }

    Object.values(els).forEach((el) => el.addEventListener("input", update));
    els.type.addEventListener("change", update);
    update();
  }

  return {
    mount(labId, container) {
      if (!container) return;
      if (labId === "lab-mm") renderMMLab(container);
      else if (labId === "lab-vc") renderVCLab(container);
      else if (labId === "lab-ma") renderMALab(container);
      else if (labId === "lab-option") renderOptionLab(container);
      else if (labId === "lab-real-option") renderRealOptionLab(container);
    },
    mountAll(container) {
      container.innerHTML = `<div id="all-l1"></div><div id="all-l2"></div><div id="all-l3"></div><div id="all-l4"></div><div id="all-l5"></div>`;
      renderMMLab(container.querySelector("#all-l1"));
      renderVCLab(container.querySelector("#all-l2"));
      renderMALab(container.querySelector("#all-l3"));
      renderOptionLab(container.querySelector("#all-l4"));
      renderRealOptionLab(container.querySelector("#all-l5"));
    }
  };
})();
