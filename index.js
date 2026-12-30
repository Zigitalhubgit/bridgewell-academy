const ADMIN_PASS = "BridgewellAdmin2026";
const PAYSTACK_PUBLIC_KEY = "pk_test_xxxxxxxxxxxxxxxxxxxxxxxx";

const SCHOOL_CREST_SVG = `
<svg viewBox="0 0 260 280" width="90" height="96" xmlns="http://w3.org" style="filter: drop-shadow(0 8px 14px rgba(0,0,0,0.35));">
  <path d="M40 20 H130 V215 C80 205 40 165 40 115 Z" fill="#2E9E25"/>
  <path d="M130 20 H220 V115 C220 165 180 205 130 215 Z" fill="#F5E614"/>
  <path d="M54 34 H206 V114 C206 156 172 190 130 199 C88 190 54 156 54 114 Z" fill="#FFFFFF"/>
  <path d="M88 92 C95 62 155 58 175 88 C155 72 108 74 96 92 Z" fill="#2E9E25"/>
  <path d="M85 95 C90 75 120 68 142 74 C118 76 98 84 92 98 Z" fill="#F5E614"/>
  <text x="130" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="18.5" fill="#2E9E25" letter-spacing="0.5">BRIDGEWELL</text>
  <line x1="68" y1="124" x2="94" y2="124" stroke="#64748B" stroke-width="1.5"/>
  <text x="130" y="129" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="13" fill="#1E293B" letter-spacing="1">ACADEMY</text>
  <line x1="166" y1="124" x2="192" y2="124" stroke="#64748B" stroke-width="1.5"/>
  <path d="M85 138 C105 168 165 164 172 136 C160 152 115 154 94 138 Z" fill="#2E9E25"/>
  <path d="M118 156 C142 154 162 146 168 134 C168 152 140 160 118 156 Z" fill="#F5E614"/>
  <polygon points="22,175 58,175 58,255 40,238 22,255" fill="#25851E"/>
  <polygon points="238,175 202,175 202,255 220,238 238,255" fill="#25851E"/>
  <path d="M22 175 Q130 225 238 175 L238 212 Q130 262 22 212 Z" fill="#2E9E25" stroke="#1E7018" stroke-width="1.5"/>
  <path id="ribbonCurve" d="M35 203 Q130 248 225 203" fill="none"/>
  <text font-family="Arial, sans-serif" font-weight="800" font-size="11.5" fill="#FFFFFF" letter-spacing="1">
    <textPath href="#ribbonCurve" startOffset="50%" text-anchor="middle">CITADEL OF EXCELLENCE</textPath>
  </text>
</svg>`;

function calcGrade(total) {
  if (total >= 75) return { grade: "A", remark: "Excellent" };
  if (total >= 65) return { grade: "B", remark: "Very Good" };
  if (total >= 50) return { grade: "C", remark: "Credit" };
  if (total >= 40) return { grade: "D", remark: "Pass" };
  return { grade: "F", remark: "Needs Improvement" };
}

function generatePin() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function layout(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Bridgewell Academy</title>
  <script src="https://paystack.co"></script>
  <style>
    :root { --green: #2E9E25; --green-dark: #1B6B15; --yellow: #F5E614; --yellow-deep: #D9CA00; --bg: #F3F8F3; --white: #FFFFFF; }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, sans-serif; }
    body { background: var(--bg); color: #1E293B; line-height: 1.6; }
    header { background: linear-gradient(135deg, var(--green-dark), var(--green)); color: var(--white); padding: 14px 20px; position: sticky; top: 0; z-index: 100; box-shadow: 0 8px 20px rgba(27,107,21,0.3); border-bottom: 4px solid var(--yellow); }
    .nav-wrap { max-width: 1100px; margin: auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
    .brand-box { display: flex; align-items: center; gap: 12px; text-decoration: none; }
    .brand-text { font-size: 1.35rem; font-weight: 900; color: var(--yellow); text-shadow: 0 2px 4px rgba(0,0,0,0.3); }
    .brand-text span { color: var(--white); display: block; font-size: 0.78rem; font-weight: 500; text-shadow: none; }
    nav a { color: var(--white); text-decoration: none; margin-left: 8px; font-weight: 700; font-size: 0.9rem; padding: 7px 12px; border-radius: 8px; }
    nav a:hover { background: var(--yellow); color: var(--green-dark); }
    .hero { background: radial-gradient(circle at top right, #37B82D, var(--green-dark)); color: var(--white); padding: 55px 20px; text-align: center; perspective: 1000px; }
    .hero-card { max-width: 840px; margin: auto; background: rgba(255,255,255,0.1); border: 2px solid var(--yellow); border-radius: 22px; padding: 35px 25px; box-shadow: 0 25px 50px rgba(0,0,0,0.35), inset 0 1px 2px rgba(255,255,255,0.3); transform: rotateX(2deg); transition: transform 0.4s ease; }
    .hero-card:hover { transform: rotateX(0deg) translateY(-5px); }
    .badge { display: inline-block; background: var(--yellow); color: var(--green-dark); font-weight: 900; padding: 5px 16px; border-radius: 50px; font-size: 0.8rem; margin: 12px 0; }
    .hero h1 { font-size: 2.1rem; margin-bottom: 10px; }
    .container { max-width: 1100px; margin: 30px auto; padding: 0 16px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 20px; }
    .card-3d { background: var(--white); border-radius: 16px; padding: 24px; box-shadow: 0 12px 24px rgba(27,107,21,0.1), 0 5px 0 var(--green); border: 1px solid #DCE8DC; border-top: 4px solid var(--yellow); transition: transform 0.3s ease; }
    .card-3d:hover { transform: translateY(-5px); }
    .card-3d h3 { color: var(--green-dark); margin-bottom: 8px; }
    .btn { display: inline-block; background: linear-gradient(135deg, var(--yellow), var(--yellow-deep)); color: var(--green-dark); font-weight: 900; padding: 12px 24px; border-radius: 10px; text-decoration: none; border: none; cursor: pointer; font-size: 0.95rem; box-shadow: 0 6px 15px rgba(0,0,0,0.2); }
    .btn-green { background: var(--green-dark); color: var(--white); border: 1.5px solid var(--yellow); }
    .btn-sm { padding: 6px 12px; font-size: 0.8rem; border-radius: 6px; }
    input, select, textarea { width: 100%; padding: 12px; margin: 8px 0 16px; border: 1.5px solid #CBD5E1; border-radius: 10px; font-size: 1rem; background: #F8FAFC; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; background: var(--white); }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #E2E8F0; font-size: 0.9rem; }
    th { background: var(--green-dark); color: var(--yellow); }
    .pin-pill { background: #FEF9C3; color: #854D0E; border: 1px solid #FDE047; padding: 3px 8px; border-radius: 6px; font-family: monospace; font-weight: 800; }
    footer { background: var(--green-dark); color: #ECFDF5; text-align: center; padding: 30px 20px; margin-top: 50px; border-top: 5px solid var(--yellow); font-size: 0.9rem; }
    @media print { header, footer, .no-print { display: none !important; } }
  </style>
</head>
<body>
  <header>
    <div class="nav-wrap">
      <a href="/" class="brand-box">
        <div style="width:46px; height:50px; display:flex; align-items:center;">${SCHOOL_CREST_SVG.replace('width="90" height="96"', 'width="46" height="50"')}</div>
        <div class="brand-text">BRIDGEWELL ACADEMY<span>Citadel of Excellence • Nkwelle Ezunaka</span></div>
      </a>
      <nav>
        <a href="/">Home</a>
        <a href="/results">Check Result</a>
        <a href="/fees">Pay Fees</a>
        <a href="/admin">Admin Portal</a>
      </nav>
    </div>
  </header>
  ${content}
  <footer>
    <p><strong style="color:var(--yellow);">BRIDGEWELL ACADEMY</strong> — Citadel of Excellence</p>
    <p>No. 1 Sir Christian Umeasalugo Street, Maryland Estate, Nkwelle Ezunaka, Onitsha, Anambra State</p>
    <p>Tel: +234 803 333 0748 | +234 818 487 3700 | Email: bridgewellacad01@gmail.com</p>
  </footer>
</body>
</html>`;
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/") {
      const { results: news } = await env.DB.prepare("SELECT * FROM announcements ORDER BY id DESC LIMIT 3").all();
      const newsHtml = news.map(n => `<div class="card-3d"><h3>📢 ${n.title}</h3><p>${n.body}</p></div>`).join("");
      return new Response(layout("Home", `<section class="hero"><div class="hero-card">${SCHOOL_CREST_SVG}<br/><span class="badge">CITADEL OF EXCELLENCE • EVERY CHILD COUNTS</span><h1>Welcome to Bridgewell Academy</h1><p style="margin-bottom:24px;color:#F0FDF4;">Nurturing future leaders across Day Care, Pre-School, Nursery, and Primary Education in Nkwelle Ezunaka.</p><a href="/results" class="btn">Check Exam Results</a><a href="/fees" class="btn btn-green" style="margin-left:10px;">Pay School Fees</a></div></section><div class="container"><h2 style="color:var(--green-dark);margin-bottom:10px;">Academic Levels Offered</h2><div class="grid"><div class="card-3d"><h3>🧸 Day Care</h3><p>Safe, loving early childhood care for infants and toddlers.</p></div><div class="card-3d"><h3>🎨 Pre-School</h3><p>Play-based foundational learning building curiosity and social skills.</p></div><div class="card-3d"><h3>📚 Nursery Education</h3><p>Structured literacy, numeracy, phonics, and moral development (Nursery 1–3).</p></div><div class="card-3d"><h3>🎓 Primary Education</h3><p>Comprehensive academic excellence, ICT training, and leadership (Primary 1–6).</p></div></div><h2 style="color:var(--green-dark);margin:35px 0 10px;">School Notice Board</h2><div class="grid">${newsHtml || "<p>No announcements yet.</p>"}</div></div>`), { headers: { "Content-Type": "text/html;charset=UTF-8" } });
    }

    if (path === "/results") {
      let resultBlock = "";
      if (request.method === "POST") {
        const fd = await request.formData();
        const adm = (fd.get("admission_no") || "").trim().toUpperCase(), pin = (fd.get("pin") || "").trim(), session = fd.get("session"), term = fd.get("term");
        const student = await env.DB.prepare("SELECT * FROM students WHERE UPPER(admission_no) = ? AND result_pin = ?").bind(adm, pin).first();
        if (!student) {
          resultBlock = `<div class="card-3d" style="border-left:5px solid red;margin-top:20px;"><strong>Access Denied:</strong> Invalid Student Admission Number or Result PIN.</div>`;
        } else {
          const { results: scores } = await env.DB.prepare("SELECT * FROM results WHERE UPPER(admission_no) = ? AND session = ? AND term = ?").bind(adm, session, term).all();
          if (scores.length === 0) {
            resultBlock = `<div class="card-3d" style="margin-top:20px;">PIN verified for <strong>${student.full_name}</strong>, but no results uploaded yet for <strong>${term} (${session})</strong>.</div>`;
          } else {
            let grandTotal = 0;
            const rows = scores.map(s => { grandTotal += s.total_score; return `<tr><td>${s.subject}</td><td>${s.ca_score}</td><td>${s.exam_score}</td><td><strong>${s.total_score}</strong></td><td>${s.grade}</td><td>${s.remark}</td></tr>`; }).join("");
            const avg = (grandTotal / scores.length).toFixed(1);
            resultBlock = `<div class="card-3d" style="margin-top:25px;"><div style="display:flex;align-items:center;gap:15px;border-bottom:2px solid var(--green);padding-bottom:12px;margin-bottom:15px;">${SCHOOL_CREST_SVG.replace('width="90" height="96"', 'width="60" height="65"')}<div><h2 style="color:var(--green-dark);margin:0;">BRIDGEWELL ACADEMY</h2><p style="margin:0;font-weight:700;">Citadel of Excellence • Terminal Report Sheet</p></div></div><p><strong>Student Name:</strong> ${student.full_name} &nbsp;|&nbsp; <strong>Admission No:</strong> ${student.admission_no}</p><p><strong>Class:</strong> ${student.class_name} &nbsp;|&nbsp; <strong>Term:</strong> ${term} (${session})</p><div class="table-wrap"><table><thead><tr><th>Subject</th><th>CA (30)</th><th>Exam (70)</th><th>Total (100)</th><th>Grade</th><th>Remark</th></tr></thead><tbody>${rows}</tbody></table></div><p style="margin-top:15px;font-size:1.1rem;"><strong>Total Score:</strong> ${grandTotal} &nbsp;|&nbsp; <strong>Average:</strong> ${avg}%</p><button onclick="window.print()" class="btn no-print" style="margin-top:15px;">🖨️ Print / Save PDF Result</button></div>`;
          }
        }
      }
      return new Response(layout("Check Result", `<div class="container" style="max-width:700px;"><div class="card-3d no-print"><h2>🔐 Online Exam Result Checker</h2><p style="margin-bottom:15px;color:#64748B;">Demo Test: Admission No <strong>BWA/2026/001</strong> | PIN <strong>2026</strong></p><form method="POST"><label><strong>Student Admission Number</strong></label><input name="admission_no" placeholder="e.g. BWA/2026/001" required /><label><strong>Result Checker PIN</strong></label><input name="pin" placeholder="Enter your Result PIN" required /><label><strong>Academic Session</strong></label><select name="session"><option>2025/2026</option><option>2026/2027</option></select><label><strong>Term</strong></label><select name="term"><option>First Term</option><option>Second Term</option><option>Third Term</option></select><button type="submit" class="btn">Verify PIN & View Result</button></form></div>${resultBlock}</div>`), { headers: { "Content-Type": "text/html;charset=UTF-8" } });
    }

    if (path === "/fees") {
      let feeBlock = "";
      if (request.method === "POST") {
        const fd = await request.formData();
        if (fd.get("action") === "verify_payment") {
          const adm = fd.get("admission_no"), amount = Number(fd.get("amount")), ref = fd.get("reference");
          await env.DB.prepare("INSERT INTO payments (reference, admission_no, amount) VALUES (?, ?, ?)").bind(ref, adm, amount).run();
          await env.DB.prepare("UPDATE students SET fee_paid = fee_paid + ? WHERE admission_no = ?").bind(amount, adm).run();
          feeBlock = `<div class="card-3d" style="border-left:5px solid var(--green);margin-top:20px;"><h3>✅ Payment Recorded!</h3><p>Reference: <strong>${ref}</strong> | Amount Paid: <strong>₦${amount.toLocaleString()}</strong></p></div>`;
        } else {
          const adm = (fd.get("admission_no") || "").trim().toUpperCase();
          const student = await env.DB.prepare("SELECT * FROM students WHERE UPPER(admission_no) = ?").bind(adm).first();
          if (!student) {
            feeBlock = `<div class="card-3d" style="border-left:5px solid red;margin-top:20px;">Student Admission Number not found.</div>`;
          } else {
            const balance = Math.max(0, student.fee_amount - student.fee_paid);
            feeBlock = `<div class="card-3d" style="margin-top:20px;"><h3>Fee Summary: ${student.full_name} (${student.class_name})</h3><p><strong>Total Term Fee:</strong> ₦${student.fee_amount.toLocaleString()}</p><p><strong>Amount Paid:</strong> ₦${student.fee_paid.toLocaleString()}</p><p style="font-size:1.2rem;color:var(--green-dark);margin:10px 0;"><strong>Outstanding Balance: ₦${balance.toLocaleString()}</strong></p>${balance > 0 ? `<input type="number" id="payAmount" value="${balance}" max="${balance}" min="1000" /><button type="button" class="btn" onclick="var a=document.getElementById('payAmount').value;PaystackPop.setup({key:'${PAYSTACK_PUBLIC_KEY}',email:'bridgewellacad01@gmail.com',amount:a*100,currency:'NGN',ref:'BWA_'+Date.now(),callback:function(r){document.getElementById('paidAmtInput').value=a;document.getElementById('paidRefInput').value=r.reference;document.getElementById('confirmForm').submit();}}).openIframe();">💳 Pay Online Now (Card / Transfer / USSD)</button><form id="confirmForm" method="POST" style="display:none;"><input name="action" value="verify_payment" /><input name="admission_no" value="${student.admission_no}" /><input name="amount" id="paidAmtInput" /><input name="reference" id="paidRefInput" /></form>` : `<p style="color:var(--green);font-weight:bold;">🎉 All fees cleared for this term!</p>`}</div>`;
          }
        }
      }
      return new Response(layout("Pay School Fees", `<div class="container" style="max-width:650px;"><div class="card-3d"><h2>💳 Online School Fees Payment</h2><form method="POST"><label>Student Admission Number</label><input name="admission_no" placeholder="e.g. BWA/2026/001" required /><button type="submit" class="btn">Check Fee Balance</button></form></div>${feeBlock}</div>`), { headers: { "Content-Type": "text/html;charset=UTF-8" } });
    }

    if (path === "/admin") {
      let msg = "", authed = url.searchParams.get("key") === ADMIN_PASS;
      if (request.method === "POST") {
        const fd = await request.formData(), formType = fd.get("form_type");
        if (formType === "login") {
          if (fd.get("password") === ADMIN_PASS) return Response.redirect(`${url.origin}/admin?key=${ADMIN_PASS}`, 303);
          msg = `<p style="color:red;">Incorrect Admin Password.</p>`;
        } else if (authed) {
          if (formType === "add_student") {
            const pinToUse = (fd.get("result_pin") || "").trim() || generatePin();
            await env.DB.prepare("INSERT INTO students (admission_no, full_name, class_name, fee_amount, result_pin) VALUES (?, ?, ?, ?, ?)").bind(fd.get("admission_no").trim().toUpperCase(), fd.get("full_name"), fd.get("class_name"), Number(fd.get("fee_amount")), pinToUse).run();
            msg = `<div class="card-3d" style="border-left:5px solid var(--green);margin-bottom:20px;">✅ Student Registered! Result PIN: <span class="pin-pill">${pinToUse}</span></div>`;
          }
          if (formType === "reset_pin") {
            const newPin = generatePin(), targetAdm = fd.get("admission_no");
            await env.DB.prepare("UPDATE students SET result_pin = ? WHERE admission_no = ?").bind(newPin, targetAdm).run();
                        msg = `<div class="card-3d" style="border-left:5px solid var(--green);margin-bottom:20px;">🔄 New PIN for <strong>${targetAdm}</strong>: <span class="pin-pill">${newPin}</span></div>`;
          }
          if (formType === "add_result") {
            const ca = Number(fd.get("ca_score")), exam = Number(fd.get("exam_score")), total = ca + exam, { grade, remark } = calcGrade(total);
            await env.DB.prepare("INSERT INTO results (admission_no, session, term, subject, ca_score, exam_score, total_score, grade, remark) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(fd.get("admission_no").trim().toUpperCase(), fd.get("session"), fd.get("term"), fd.get("subject"), ca, exam, total, grade, remark).run();
            msg = `<div class="card-3d" style="border-left:5px solid var(--green);margin-bottom:20px;">✅ Result Saved (${total} - ${grade})!</div>`;
          }
          if (formType === "add_news") {
            await env.DB.prepare("INSERT INTO announcements (title, body) VALUES (?, ?)").bind(fd.get("title"), fd.get("body")).run();
            msg = `<div class="card-3d" style="border-left:5px solid var(--green);margin-bottom:20px;">✅ Notice Published!</div>`;
          }
        }
      }
      if (!authed) return new Response(layout("Admin Login", `<div class="container" style="max-width:450px;"><div class="card-3d"><h2>🔐 School Admin Login</h2>${msg}<form method="POST"><input type="hidden" name="form_type" value="login" /><label>Admin Password</label><input type="password" name="password" required /><button type="submit" class="btn">Access Dashboard</button></form></div></div>`), { headers: { "Content-Type": "text/html;charset=UTF-8" } });
      const { results: students } = await env.DB.prepare("SELECT * FROM students ORDER BY class_name, full_name").all();
      const studentRows = students.map(s => `<tr><td><strong>${s.admission_no}</strong></td><td>${s.full_name}</td><td>${s.class_name}</td><td>₦${s.fee_paid.toLocaleString()} / ₦${s.fee_amount.toLocaleString()}</td><td><span class="pin-pill">${s.result_pin}</span></td><td><form method="POST" style="margin:0;"><input type="hidden" name="form_type" value="reset_pin" /><input type="hidden" name="admission_no" value="${s.admission_no}" /><button type="submit" class="btn btn-green btn-sm">🔄 New PIN</button></form></td></tr>`).join("");
      return new Response(layout("Admin Dashboard", `<div class="container"><h2 style="color:var(--green-dark);margin-bottom:15px;">Bridgewell Academy Admin Dashboard</h2>${msg}<div class="grid"><div class="card-3d"><h3>1. Register Student</h3><form method="POST"><input type="hidden" name="form_type" value="add_student" /><input name="admission_no" placeholder="Admission No (e.g. BWA/2026/002)" required /><input name="full_name" placeholder="Student Full Name" required /><select name="class_name"><option>Day Care</option><option>Pre-School</option><option>Nursery 1</option><option>Nursery 2</option><option>Nursery 3</option><option>Primary 1</option><option>Primary 2</option><option>Primary 3</option><option>Primary 4</option><option>Primary 5</option><option>Primary 6</option></select><input name="fee_amount" type="number" placeholder="Term School Fee (₦)" required /><input name="result_pin" placeholder="Result PIN (leave blank for auto PIN)" /><button type="submit" class="btn">Save Student</button></form></div><div class="card-3d"><h3>2. Upload Exam Score</h3><form method="POST"><input type="hidden" name="form_type" value="add_result" /><input name="admission_no" placeholder="Student Admission No" required /><select name="session"><option>2025/2026</option><option>2026/2027</option></select><select name="term"><option>First Term</option><option>Second Term</option><option>Third Term</option></select><input name="subject" placeholder="Subject (e.g. Mathematics)" required /><input name="ca_score" type="number" max="30" placeholder="CA Score (Max 30)" required /><input name="exam_score" type="number" max="70" placeholder="Exam Score (Max 70)" required /><button type="submit" class="btn">Save Subject Score</button></form></div><div class="card-3d"><h3>3. Post School Notice</h3><form method="POST"><input type="hidden" name="form_type" value="add_news" /><input name="title" placeholder="Notice Title" required /><textarea name="body" rows="4" placeholder="Write announcement..." required></textarea><button type="submit" class="btn">Publish Notice</button></form></div></div><div class="card-3d" style="margin-top:25px;"><h3>Class & Student Records (${students.length} Students)</h3><div class="table-wrap"><table><thead><tr><th>Admission No</th><th>Name</th><th>Class</th><th>Fees</th><th>Active Result PIN</th><th>PIN Action</th></tr></thead><tbody>${studentRows}</tbody></table></div></div></div>`), { headers: { "Content-Type": "text/html;charset=UTF-8" } });
    }
    return new Response("Page not found", { status: 404 });
  }
};
