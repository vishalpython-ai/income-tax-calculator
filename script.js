function calculateTax() {

  // ========= READ INPUTS =========
  const empName   = document.getElementById("empName").value || "";
  const pan       = document.getElementById("pan").value || "";
  const employer  = document.getElementById("employer").value || "";
  const tan       = document.getElementById("tan").value || "";

  const currSalary   = Number(document.getElementById("currSalary").value) || 0;
  const prevSalary   = Number(document.getElementById("prevSalary").value) || 0;
  const otherSources = Number(document.getElementById("otherSources").value) || 0;
  const nps          = Number(document.getElementById("npsDeduction").value) || 0;

  const tdsCurrent   = Number(document.getElementById("tdsCurrent").value) || 0;
  const tdsPrevious  = Number(document.getElementById("tdsPrevious").value) || 0;

  // ========= CONSTANTS =========
  const STANDARD_DEDUCTION = 75000;
  const REBATE_87A_LIMIT   = 1200000;
  const REBATE_87A_CAP     = 60000;

  // ========= INCOME CALCULATION =========
  const grossSalary       = currSalary + prevSalary;
  const incomeAfterStdDed = Math.max(0, grossSalary - STANDARD_DEDUCTION);
  const grossIncome       = incomeAfterStdDed + otherSources;
  const netTaxableIncome  = Math.max(0, grossIncome - nps);

  // ========= NEW REGIME SLAB TAX (FY 2025-26) =========
  let slabTax = 0;
  let remaining = netTaxableIncome;

  if (remaining > 400000) {
    remaining -= 400000;

    let slab = Math.min(remaining, 400000); // 4L–8L
    slabTax += slab * 0.05;
    remaining -= slab;

    if (remaining > 0) {
      slab = Math.min(remaining, 400000); // 8L–12L
      slabTax += slab * 0.10;
      remaining -= slab;

      if (remaining > 0) {
        slab = Math.min(remaining, 400000); // 12L–16L
        slabTax += slab * 0.15;
        remaining -= slab;

        if (remaining > 0) {
          slab = Math.min(remaining, 400000); // 16L–20L
          slabTax += slab * 0.20;
          remaining -= slab;

          if (remaining > 0) {
            slabTax += remaining * 0.30; // Above 20L
          }
        }
      }
    }
  }

  // ========= 87A REBATE =========
  let rebate87A = 0;
  if (netTaxableIncome <= REBATE_87A_LIMIT) {
    rebate87A = Math.min(slabTax, REBATE_87A_CAP);
  }

  const taxAfter87A = slabTax - rebate87A;

  // ========= MARGINAL RELIEF =========
  let finalSlabTax = taxAfter87A;

  if (netTaxableIncome > REBATE_87A_LIMIT) {
    const excessIncome = netTaxableIncome - REBATE_87A_LIMIT;
    if (finalSlabTax > excessIncome) {
      finalSlabTax = excessIncome;
    }
  }

  // ========= CESS =========
  const cess = finalSlabTax * 0.04;
  const totalTax = finalSlabTax + cess;

  // ========= TDS & BALANCE =========
  const totalTDS   = tdsCurrent + tdsPrevious;
  const balanceTax = totalTax - totalTDS;

  // ========= FORMAT =========
  const fmt = n => "₹" + Math.round(n).toLocaleString("en-IN");

  // ========= OUTPUT =========
  document.getElementById("result").innerHTML = `
    <h3 style="text-align:center;">New Tax Regime – Income Tax Computation</h3>
    <p style="text-align:center;">FY 2025-26 | AY 2026-27</p>

    <table width="100%" border="1" cellspacing="0" cellpadding="6">
      <tr><td>Employee Name</td><td align="right">${empName}</td></tr>
      <tr><td>PAN</td><td align="right">${pan}</td></tr>
      <tr><td>Employer Name</td><td align="right">${employer}</td></tr>
      <tr><td>TAN</td><td align="right">${tan}</td></tr>

      <tr><th align="left">Description</th><th align="right">Amount (₹)</th></tr>

      <tr><td>Gross Salary</td><td align="right">${fmt(grossSalary)}</td></tr>
      <tr><td>Income from Other Sources</td><td align="right">${fmt(otherSources)}</td></tr>
      <tr><td>Standard Deduction</td><td align="right">${fmt(STANDARD_DEDUCTION)}</td></tr>
      
      <tr><td>Employer NPS u/s 80CCD(2)</td><td align="right">${fmt(nps)}</td></tr>

      <tr><td><b>Net Taxable Income</b></td><td align="right"><b>${fmt(netTaxableIncome)}</b></td></tr>

      <tr><td>Slab Tax</td><td align="right">${fmt(slabTax)}</td></tr>
      <tr><td>87A Rebate</td><td align="right">${fmt(rebate87A)}</td></tr>
      <tr><td>Slab Tax after 87A (Pre Marginal Relief)</td><td align="right">${fmt(taxAfter87A)}</td></tr>
      <tr><td><b>Final Slab Tax after Marginal Relief</b></td><td align="right"><b>${fmt(finalSlabTax)}</b></td></tr>

      <tr><td>Health & Education Cess @4%</td><td align="right">${fmt(cess)}</td></tr>
      <tr><td><b>Total Tax Payable</b></td><td align="right"><b>${fmt(totalTax)}</b></td></tr>

      <tr><td>Total TDS (Previous + Current)</td><td align="right">${fmt(totalTDS)}</td></tr>
      <tr>
        <td><b>Balance Tax Payable / Refund</b></td>
        <td align="right"><b>${fmt(balanceTax)}</b></td>
      </tr>
    </table>

    <br><br>

    <b>Declaration</b><br><br>
    I hereby declare that the information provided above is true and correct to
    the best of my knowledge and belief.

    <br><br><br>

    <table width="100%">
      <tr>
        <td width="50%">
          Place: ___________<br><br>
          Date: ___________
        </td>
        <td width="50%" align="right">
          <b>${empName}</b><br>
          (Signature of Employee)
        </td>
      </tr>
    </table>
  `;
    
  // SHOW MESSAGE & PRINT BUTTON
  document.getElementById("result").style.display = "block";
document.getElementById("footerNote").style.display = "block";
document.getElementById("printBtn").style.display = "inline-block";

}
