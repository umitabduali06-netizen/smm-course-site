document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("ctaBtn");
  const msg = document.getElementById("ctaMsg");

  if (!btn || !msg) return;

  btn.addEventListener("click", () => {
    // “жазылу” имитациясы
    const name = prompt("Атыңды жазшы (тек демо):");
    if (!name) {
      msg.textContent = "Жарайды 🙂 Қайтадан басып көр.";
      return;
    }
    msg.textContent = `✅ ${name}, өтінім қабылданды! Менеджер саған хабарласады.`;
  });
});
