const questions = [
  {
    q: "Which language runs in browser?",
    o: ["Java", "C", "Python", "JavaScript"],
    a: 3
  },
  {
    q: "CSS stands for?",
    o: ["Creative", "Cascading", "Computer", "Central"],
    a: 1
  },
  {
    q: "HTML is?",
    o: ["Markup", "Programming", "Database", "Server"],
    a: 0
  },
  {
    q: "JS variable keyword?",
    o: ["int", "var", "let", "define"],
    a: 2
  },
  {
    q: "DOM stands for?",
    o: ["Data", "Document", "Display", "Digital"],
    a: 1
  },
  {
    q: "Which is frontend?",
    o: ["Node", "MongoDB", "HTML", "Express"],
    a: 2
  },
  {
    q: "LocalStorage stores data?",
    o: ["Session", "Forever", "Server", "Temp"],
    a: 1
  },
  {
    q: "JS array index starts?",
    o: ["1", "0", "-1", "Any"],
    a: 1
  },
  {
    q: "Which tag for JS?",
    o: ["<js>", "<script>", "<code>", "<javascript>"],
    a: 1
  },
  {
    q: "CSS property for flex?",
    o: ["grid", "float", "flex", "block"],
    a: 2
  },
  {
    q: "Which is backend?",
    o: ["CSS", "HTML", "Node", "Bootstrap"],
    a: 2
  },
  {
    q: "HTTP stands for?",
    o: ["HyperText", "HighText", "HyperTool", "Host"],
    a: 0
  },
  {
    q: "Which is loop?",
    o: ["if", "for", "switch", "case"],
    a: 1
  },
  {
    q: "Which symbol for id?",
    o: ["#", ".", "*", "&"],
    a: 0
  },
  {
    q: "GitHub is?",
    o: ["IDE", "Repo", "Browser", "Compiler"],
    a: 1
  },
  {
    q: "JS file extension?",
    o: [".java", ".js", ".jsx", ".json"],
    a: 1
  },
  {
    q: "Which is styling?",
    o: ["HTML", "CSS", "JS", "SQL"],
    a: 1
  },
  {
    q: "Which not datatype?",
    o: ["String", "Boolean", "Float", "Undefined"],
    a: 2
  },
  {
    q: "Which method logs?",
    o: ["log()", "print()", "write()", "show()"],
    a: 0
  },
  {
    q: "Which is framework?",
    o: ["React", "HTML", "CSS", "JS"],
    a: 0
  }
];



let index = 0;
let answers = Array(20).fill(null);
let timeLeft = 300;
const totalTime = 300;

const qText = document.getElementById("question");
const spans = document.querySelectorAll(".options span");
const radios = document.querySelectorAll("input[name='opt']");
const qNo = document.getElementById("qNo");
const timeEl = document.getElementById("time");
const bar = document.getElementById("progressBar");
const resultBox = document.getElementById("result");
const resultTitle = document.getElementById("resultTitle");
const bestEl = document.getElementById("best");
const prevBtn = document.getElementById("prev");



function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}


function loadQuestion() {
  qText.textContent = questions[index].q;
  qNo.textContent = index + 1;

  spans.forEach((s, i) => s.textContent = questions[index].o[i]);
  radios.forEach(r => r.checked = false);

  if (answers[index] !== null) {
    radios[answers[index]].checked = true;
  }
  prevBtn.disabled = index === 0;
}



radios.forEach(r => {
  r.addEventListener("change", () => {
    answers[index] = +r.value;
  });
});

prevBtn.onclick = () => {
  if (index > 0) {
    index--;
    loadQuestion();
  }
};


document.getElementById("next").onclick = () => {
  if (index < questions.length - 1) {
    index++;
    loadQuestion();
  }
};


document.getElementById("submit").onclick = () => submitQuiz(false);


function submitQuiz(timeout) {
  clearInterval(timer);

  let correct = answers.
    filter((a, i) => a === questions[i].a).length;
  let percent = Math.
    round((correct / questions.length) * 100);

  document.getElementById("correct").textContent = correct;
  document.getElementById("wrong").textContent = questions.length - correct;
  document.getElementById("score").textContent = `${correct}/${questions.length}`;
  document.getElementById("percent").textContent = percent;


  let best = Number(localStorage.getItem("bestScore")) || 0;
  if (correct > best) {
    best = correct;
    localStorage.setItem("bestScore", best);
  }
  bestEl.textContent = best;

  if (timeout) {
    resultTitle.textContent = "Time is Up!"
  };

  document.querySelector(".options").style.display = "none";
  document.querySelector(".actions").style.display = "none";
  qText.style.display = "none";
  resultBox.style.display = "block";
}


timeEl.textContent = formatTime(timeLeft);

const timer = setInterval(() => {
  timeLeft--;
  timeEl.textContent = formatTime(timeLeft);
  bar.style.width = (timeLeft / totalTime) * 100 + "%";

  if (timeLeft <= 0) {
    submitQuiz(true);
  }
}, 1000);


const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggle.textContent = "Light Mode";
}

toggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
  toggle.textContent = document.body.classList.contains("dark")
    ? "Light Mode"
    : "Dark Mode";
};


bestEl.textContent = Number(localStorage.getItem("bestScore")) || 0;


function restart() {
  location.reload();
}


loadQuestion();
