document.addEventListener("DOMContentLoaded", function () {
  const ex = document.getElementById("examples");

  const examples = [
  
    { title: "Ví dụ 1", content: () => {
        const data = [{l:19.08,h:19.85,f:3},{l:19.85,h:19.90,f:5},{l:19.90,h:19.95,f:16},{l:19.95,h:20.00,f:28},
                      {l:20.00,h:20.05,f:23},{l:20.05,h:20.10,f:14},{l:20.10,h:20.15,f:7},{l:20.15,h:20.20,f:4}];
        let sumFX = 0, sumFX2 = 0;
        data.forEach(d => { const m = (d.l + d.h)/2; sumFX += m*d.f; sumFX2 += m*m*d.f; });
        const mean = sumFX/100;
        const variance = sumFX2/100 - mean*mean;
        const std = Math.sqrt(variance);
        const E = 1.96 * 0.01 / 10;
        return `
          <strong>Đường kính của 100 chi tiết do một máy sản xuất có số liệu:</strong>
          <table><tr><th>Đường kính (mm)</th><th>Số chi tiết</th></tr>
            ${data.map(d=>`<tr><td>${d.l} – ${d.h}</td><td>${d.f}</td></tr>`).join('')}</table>
          <div class="step"><strong>a) Tính các đặc trưng mẫu:</strong><br>
            x̄ = ${mean.toFixed(4)} mm<br>
            s² ≈ ${variance.toFixed(6)}<br>
            s ≈ <strong>${std.toFixed(4)} mm</strong></div>
          <div class="step"><strong>b) Khoảng tin cậy 95% (σ = 0,01):</strong><br>
            E = 1,96 × 0,01/10 = 0,00196<br>
            <strong>[${(mean-E).toFixed(4)}; ${(mean+E).toFixed(4)}] mm</strong></div>
          <div class="result">Kết luận: Đường kính trung bình nằm trong [${(mean-E).toFixed(4)}; ${(mean+E).toFixed(4)}] mm (95%)</div>`;
    }},

   
    { title: "Ví dụ 2", content: () => {
        const calc = a => { let n=0,sx=0,sx2=0; a.forEach(o=>{n+=o.f;sx+=o.x*o.f;sx2+=o.x*o.x*o.f;});
          const m=sx/n; return {m:m.toFixed(3), v:(sx2/n-m*m).toFixed(3), s:Math.sqrt(sx2/n-m*m).toFixed(3)};};
        const t1 = calc([{x:12,f:2},{x:13,f:5},{x:15,f:8},{x:17,f:4},{x:18,f:4},{x:20,f:2}]);
        const t2 = calc([{x:21,f:2},{x:24,f:5},{x:25,f:8},{x:26,f:4},{x:28,f:4},{x:32,f:2},{x:34,f:5}]);
        return `
          <strong>Tính trung bình, phương sai, độ lệch chuẩn:</strong>
          <table><tr><th>xᵢ</th><td>12</td><td>13</td><td>15</td><td>17</td><td>18</td><td>20</td></tr>
                 <tr><th>nᵢ</th><td>2</td><td>5</td><td>8</td><td>4</td><td>4</td><td>2</td></tr></table>
          <div class="step">x̄ = <strong>${t1.m}</strong>, s² = <strong>${t1.v}</strong>, s = <strong>${t1.s}</strong></div>
          <table><tr><th>yᵢ</th><td>21</td><td>24</td><td>25</td><td>26</td><td>28</td><td>32</td><td>34</td></tr>
                 <tr><th>nᵢ</th><td>2</td><td>5</td><td>8</td><td>4</td><td>4</td><td>2</td><td>5</td></tr></table>
          <div class="step">ȳ = <strong>${t2.m}</strong>, s² = <strong>${t2.v}</strong>, s = <strong>${t2.s}</strong></div>
          <div class="result">Hoàn thành</div>`;
    }},


    { title: "Ví dụ 3", content: () => {
        const mean = 20.3, E95 = 1.96*0.2, E1 = 1.645*0.2;
        return `<strong>Trọng lượng sản phẩm X ~ N(μ, 2²), cân 100 sản phẩm:</strong>
          <table><tr><th>Trọng lượng</th><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td></tr>
                 <tr><th>Số lượng</th><td>10</td><td>60</td><td>20</td><td>5</td><td>5</td></tr></table>
          <div class="step">x̄ = 20,3 kg</div>
          <div class="step">a) [${(mean-E95).toFixed(3)}; ${(mean+E95).toFixed(3)}] kg</div>
          <div class="step">b) μ ≥ ${(mean-E1).toFixed(3)} kg</div>
          <div class="step">c) μ ≤ ${(mean+E1).toFixed(3)} kg</div>
          <div class="result">Hoàn thành</div>`;
    }},

 
    { title: "Ví dụ 4", content: () => {
        const m1=3.3, m2=2.6, se=Math.sqrt(0.16*(1/5+1/6)), E=1.96*se, E1=1.645*se;
        return `<strong>So sánh 2 phương án (σ²=0,16):</strong>
          <div class="step">x̄₁ = 3,3; x̄₂ = 2,6 → hiệu = 0,7</div>
          <div class="step">a) [${(0.7-E).toFixed(3)}; ${(0.7+E).toFixed(3)}]</div>
          <div class="step">b) ≥ ${(0.7-E1).toFixed(3)}</div>
          <div class="step">c) ≤ ${(0.7+E1).toFixed(3)}</div>
          <div class="result">Phương án 1 đắt hơn</div>`;
    }},

    
    { title: "Ví dụ 5", content: () => {
        const p=6/15, se=Math.sqrt(p*(1-p)/15), E=1.96*se, E1=1.645*se;
        return `<strong>15 chi tiết lấy ngẫu nhiên, có 6 phế phẩm:</strong>
          <div class="step">p̂ = 0,4</div>
          <div class="step">a) [${(p-E).toFixed(3)}; ${(p+E).toFixed(3)}]</div>
          <div class="step">b) ≥ ${(p-E1).toFixed(3)}</div>
          <div class="step">c) ≤ ${(p+E1).toFixed(3)}</div>
          <div class="result">Không thể khẳng định π ≤ 0,1</div>`;
    }},

    
    { title: "Ví dụ 6", content: () => `<strong>Tỷ lệ công nhân xin chuyển việc:</strong><br>A: 30/200, B: 65/350<br>Khoảng tin cậy hiệu chứa 0 → Chưa đủ cơ sở kết luận A thấp hơn B` },
    { title: "Ví dụ 7", content: () => `<strong>Kích thước n=25, x̄=55,4, σ=8, μ₀=52</strong><br>z = 2,125 > 1,96 → Bác bỏ H₀` },
    { title: "Ví dụ 8", content: () => `<strong>Chi tiêu n=100, x̄=2,455, σ=0,3, μ₀=2,5</strong><br>z = -1,5 → Chấp nhận H₀` },
    { title: "Ví dụ 9", content: () => `<strong>Trọng lượng bò n=100, x̄=30,1, σ=2, μ₀=30</strong><br>z = 0,5 → Chấp nhận H₀` },
    { title: "Ví dụ 10", content: () => `<strong>Lương đóng gói n=81, x̄=440, σ=36, μ₀=453</strong><br>z = -3,25 → Bác bỏ H₀` },
    { title: "Ví dụ 11", content: () => `<strong>Trọng lượng bò n=50, x̄=390, σ=35,2, μ₀=380</strong><br>z ≈ 2,01 → Bác bỏ H₀` },
    { title: "Ví dụ 12", content: () => `<strong>Lượng sữa n=25, x̄=12,5, s=2,5, μ₀=14</strong><br>t = -3 → Bác bỏ H₀` },
    { title: "Ví dụ 13", content: () => `<strong>Định mức gia công n=25, x̄=41,6, s=3,2, μ₀=44</strong><br>t ≈ -3,75 → Bác bỏ H₀` },
    { title: "Ví dụ 14", content: () => `<strong>Năng suất lúa n=47, x̄=44,5, s=4, μ₀=47</strong><br>t = -1,875 → Chấp nhận H₀` }
  ];

  examples.forEach((e, i) => {
    const div = document.createElement("div");
    div.className = "example";
    div.innerHTML = `<h3>${e.title}</h3>${e.content()}`;
    ex.appendChild(div);
  });
});