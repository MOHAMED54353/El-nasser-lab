(() => {
  const WHATSAPP_NUMBER = "201028129862";

  const form = document.getElementById("results-form");
  const statusBox = document.getElementById("results-status");
  const receiptField = document.getElementById("receipt-field");
  const noReceiptNote = document.getElementById("no-receipt-note");
  const dateInput = document.getElementById("testdate");
  const dateLabel = document.getElementById("testdate-optional");

  const value = (name) => form.elements[name].value.trim();
  const hasReceipt = () => value("has-receipt") === "yes";

  function today() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function formatDate(iso) {
    return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${iso}T00:00:00`));
  }

  function toEnglishDigits(text) {
    return text.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  }

  function showError(name, message) {
    const el = form.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = message;

    const input = form.elements[name];
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function toggleReceipt() {
    const yes = hasReceipt();
    receiptField.hidden = !yes;
    noReceiptNote.hidden = yes;
    dateLabel.hidden = !yes;
    showError("receipt", "");
    showError("testdate", "");
  }

  function validate() {
    const date = value("testdate");

    let dateError = "";
    if (dateInput.validity.badInput) dateError = "اكتب التاريخ كامل";
    else if (!date && !hasReceipt()) dateError = "اختار تاريخ التحليل";
    else if (date > today()) dateError = "التاريخ لسه ماجاش";

    const errors = {
      name:
        value("name").split(/\s+/).length < 2
          ? "اكتب الاسم الأول واسم الأب على الأقل"
          : "",
      phone: /^01[0125]\d{8}$/.test(value("phone"))
        ? ""
        : "اكتب رقم موبايل مصري صحيح (11 رقم)",
      receipt: hasReceipt() && !value("receipt") ? "اكتب رقم الإيصال" : "",
      testdate: dateError,
    };

    Object.entries(errors).forEach(([name, msg]) => showError(name, msg));

    const firstInvalid = Object.keys(errors).find((name) => errors[name]);
    if (firstInvalid) form.elements[firstInvalid].focus();
    return !firstInvalid;
  }

  function buildMessage() {
    const lines = [
      "*استعلام عن نتيجة — النصر للتحاليل الطبية*",
      "",
      `*الاسم:* ${value("name")}`,
      `*الموبايل:* ${value("phone")}`,
      `*رقم الإيصال:* ${hasReceipt() ? value("receipt") : "مش معايا"}`,
    ];
    if (value("testdate")) {
      lines.push(`*تاريخ التحليل:* ${formatDate(value("testdate"))}`);
    }
    return lines.join("\n");
  }

  dateInput.max = today();
  toggleReceipt();

  form
    .querySelectorAll('input[name="has-receipt"]')
    .forEach((r) => r.addEventListener("change", toggleReceipt));

  form.elements.phone.addEventListener("input", (e) => {
    e.target.value = toEnglishDigits(e.target.value).replace(/\D/g, "");
  });

  form.addEventListener("input", (e) => {
    const n = e.target.name;
    if (n && n !== "has-receipt") showError(n, "");
    statusBox.hidden = true;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    statusBox.hidden = true;

    if (!validate()) return;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;

    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;

    statusBox.innerHTML =
      `دوس <strong>إرسال</strong> في الواتساب عشان طلبك يوصل للمعمل.<br />` +
      `لو ماتفتحش، <a href="${url}" target="_blank" rel="noopener">دوس هنا</a>.`;
    statusBox.hidden = false;
  });
})();
