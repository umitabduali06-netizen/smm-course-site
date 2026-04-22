// lab3.js қосылғанын тексеру үшін:
console.log("lab3.js loaded ✅");

// ======================
// 1) ФАЙЛ ЖҮКТЕУ (checkbox)
// ======================
function downloadFiles() {
  const files = {
    img: { url: "https://picsum.photos/600", name: "image.jpg" },
    video: { url: "https://www.w3schools.com/html/mov_bbb.mp4", name: "video.mp4" },
    pdf: { url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", name: "document.pdf" }
  };

  const selected = document.querySelectorAll('input[name="files"]:checked');

  if (selected.length === 0) {
    alert("Кемінде бір файл таңдаңыз!");
    return;
  }

  selected.forEach((item) => {
    const key = item.value;
    const f = files[key];
    if (!f) return;

    // file:/// режимде ең тұрақты әдіс:
    const a = document.createElement("a");
    a.href = f.url;
    a.download = f.name;     // браузер кейде тыңдамайды (mp4/pdf ашылып кетуі мүмкін)
    a.target = "_blank";     // ашылып кетсе, жаңа вкладкада ашылсын
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });
}



// ======================
// 2) ВИКТОРИНА (radio) ТЕКСЕРУ
// ======================
function checkQuiz() {
  let score = 0;

  // Дұрыс жауаптар:
  // q1=2, q2=1, q3=2, q4=1, q5=1, q6=1, q7=2, q8=1, q9=1, q10=1

  if (document.querySelector('input[name="q1"]:checked')?.value === "2") score++;
  if (document.querySelector('input[name="q2"]:checked')?.value === "1") score++;
  if (document.querySelector('input[name="q3"]:checked')?.value === "2") score++;
  if (document.querySelector('input[name="q4"]:checked')?.value === "1") score++;
  if (document.querySelector('input[name="q5"]:checked')?.value === "1") score++;
  if (document.querySelector('input[name="q6"]:checked')?.value === "1") score++;
  if (document.querySelector('input[name="q7"]:checked')?.value === "2") score++;
  if (document.querySelector('input[name="q8"]:checked')?.value === "1") score++;
  if (document.querySelector('input[name="q9"]:checked')?.value === "1") score++;
  if (document.querySelector('input[name="q10"]:checked')?.value === "1") score++;

  const resultEl = document.getElementById("result");
  if (!resultEl) {
    alert("Қате: result id табылмады. lab3.html ішінде <h3 id='result'></h3> болуы керек.");
    return;
  }

  resultEl.innerText = "Сіздің нәтижеңіз: " + score + " / 10";
}