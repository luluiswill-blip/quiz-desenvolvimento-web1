// --- Perguntas do Quiz ---
const questions = [
  { question: "Para que serve o CSS?", options: ["Estruturar o conteúdo","Estilizar páginas web","Programar lógica do site","Gerenciar banco de dados"], answer:1 },
  { question: "O que significa HTML?", options: ["Hyper Text Markup Language","Home Tool Markup Language","Hyperlinks and Text Mark Language","High Text Machine Language"], answer:0 },
  { question: "Qual tag é usada para links?", options: ["&lt;a&gt;","&lt;link&gt;","&lt;href&gt;","&lt;url&gt;"], answer:0 },
  { question: "Qual a função do JavaScript?", options: ["Criar estilos","Adicionar interatividade","Criar bancos de dados","Estruturar páginas"], answer:1 },
  { question: "Qual evento é usado para clique em JS?", options: ["onmouseover","onclick","onchange","onhover"], answer:1 },
  { question: "Qual propriedade CSS altera a cor do texto?", options: ["font-color","text-color","color","background-color"], answer:2 },
  { question: "Como comentamos em JS?", options: ["&lt;!-- comentário --&gt;","// comentário","/* comentário */","b e c estão corretos"], answer:3 },
  { question: "Qual tag HTML define um parágrafo?", options: ["&lt;p&gt;","&lt;paragraph&gt;","&lt;para&gt;","&lt;txt&gt;"], answer:0 },
  { question: "Qual atributo HTML define a imagem?", options: ["src","img","href","link"], answer:0 },
  { question: "Como declarar uma variável em JS?", options: ["var nome;","let nome;","const nome;","Todas estão corretas"], answer:3 },
  { question: "Qual seletor CSS seleciona todas as tags &lt;p&gt;?", options: ["#p",".p","p","*p"], answer:2 },
  { question: "Qual comando JS mostra algo no console?", options: ["alert()","console.log()","print()","document.write()"], answer:1 },
  { question: "Qual elemento define uma lista não ordenada?", options: ["&lt;ol&gt;","&lt;li&gt;","&lt;ul&gt;","&lt;list&gt;"], answer:2 },
  { question: "Qual a função do 'id' em HTML?", options: ["Identificar elementos únicos","Criar classes","Adicionar estilos em CSS","Adicionar links"], answer:0 },
  { question: "Como linkar um arquivo CSS externo?", options: ["&lt;link rel='stylesheet' href='estilo.css'&gt;","&lt;css src='estilo.css'&gt;","&lt;style src='estilo.css'&gt;","&lt;script src='estilo.css'&gt;"], answer:0 }
];
// --- Variáveis ---

let currentQuestion = 0;
let score = 0;

// --- Elementos ---
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const userNameInput = document.getElementById("userName");
const progressBar = document.getElementById("progressBar");
const quizEl = document.getElementById("quiz");

// --- Carregar questão ---
function loadQuestion() {
  nextBtn.disabled = true;
  optionsEl.innerHTML = "";

  const q = questions[currentQuestion];
  questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;

  q.options.forEach((opt, index) => {
    const label = document.createElement("label");
    label.classList.add("option-label"); 
    label.innerHTML = `<input type="radio" name="option" value="${index}"> ${opt}`;
    optionsEl.appendChild(label);

    label.querySelector("input").addEventListener("change", () => {
      nextBtn.disabled = false;
    });
  });

// Atualiza a barra de progresso
progressBar.style.width = (currentQuestion / questions.length) * 100 + '%';

  // Animação de entrada
  quizEl.classList.remove("show");
  setTimeout(() => quizEl.classList.add("show"), 50);

  // Atualiza barra de progresso
  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
}

// --- Checar resposta ---
function checkAnswer() {
  const selected = document.querySelector('input[name="option"]:checked');
  if(!selected) return;

  const answer = parseInt(selected.value);

  // Feedback visual
  document.querySelectorAll('.option-label').forEach((label, idx) => {
    label.classList.remove('correct','wrong');
    if(idx === questions[currentQuestion].answer) label.classList.add('correct');
    if(idx === answer && answer !== questions[currentQuestion].answer) label.classList.add('wrong');
  });

  if(answer === questions[currentQuestion].answer) score++;

  nextBtn.disabled = true;

  currentQuestion++;
  progressBar.style.width = (currentQuestion / questions.length) * 100 + '%';
  
  setTimeout(() => {
    if(currentQuestion < questions.length) loadQuestion();
    else showResult();
  }, 800);
}

// --- Mostrar resultado ---
function showResult() {
  const total = questions.length;
  const errors = total - score;
  const percent = Math.round((score / total) * 100);
  const name = userNameInput.value || "Usuário";

  // Mensagem de desempenho
  let performanceMsg = "";
  if (percent >= 80) performanceMsg = `Parabéns, ${name}! Seu desempenho foi excelente! 🎉`;
  else if (percent >= 50) performanceMsg = `${name}, seu desempenho foi bom. Continue praticando! 👍`;
  else performanceMsg = `${name}, precisa melhorar. Não desista e tente novamente! 💪`;

  // Esconder quiz e mostrar resultado
  quizEl.style.display = "none";
  resultEl.style.display = "block";
  progressBar.style.width = "100%";

  // Conteúdo do resultado
  resultEl.innerHTML = `
    <h2>Resultado de ${name}</h2>
    <p>Acertos: ${score}</p>
    <p>Erros: ${errors}</p>
    <p>Aproveitamento: ${percent}%</p>
    <h3 id="performanceMsg">${performanceMsg}</h3>
    <div style="text-align:center;">
      <canvas id="resultChart" width="300" height="300"></canvas>
    </div>
  `;

  // Criar gráfico de pizza depois que o canvas existir
  setTimeout(() => {
    const ctx = document.getElementById('resultChart').getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Acertos', 'Erros'],
        datasets: [{
          data: [score, errors],
          backgroundColor: ['#00bcd4', '#f44336']
        }]
      },
      options: { 
      responsive: true,
      maintainAspectRatio: false //permite ajustar via css
    }
    });
  }, 50);
}

// --- Inicializar quiz ---
window.onload = loadQuestion;