// ===== DATA =====

const weeklySchedule = {
  0: [ // Segunda
    { time: '05:30', end: '05:30', label: 'Acordar', category: 'pessoa', icon: 'alarm-clock', color: 'amber' },
    { time: '05:30', end: '06:00', label: 'Arrumar / Café', category: 'pessoa', icon: 'coffee', color: 'amber' },
    { time: '06:00', end: '07:00', label: 'Transporte (áudio de estudo)', category: 'transporte', icon: 'headphones', color: 'sky' },
    { time: '07:00', end: '12:20', label: 'Escola', category: 'escola', icon: 'school', color: 'blue' },
    { time: '12:20', end: '13:30', label: 'Transporte / Almoço', category: 'transporte', icon: 'utensils', color: 'sky' },
    { time: '13:30', end: '14:20', label: 'Estudar matéria do cursinho', category: 'cursinho', icon: 'book-marked', color: 'purple' },
    { time: '14:30', end: '18:10', label: 'Aulas do Cursinho', category: 'cursinho', icon: 'graduation-cap', color: 'purple' },
    { time: '18:10', end: '20:00', label: 'Ir para casa (flashcards)', category: 'transporte', icon: 'layers', color: 'lilac' },
    { time: '20:00', end: '21:30', label: 'Arrumar casa / bolsa', category: 'pessoa', icon: 'home', color: 'amber' },
    { time: '21:30', end: '22:00', label: 'Leitura ou exercícios', category: 'revisao', icon: 'book-open', color: 'mint' },
  ],
  1: [ // Terça
    { time: '05:30', end: '05:30', label: 'Acordar', category: 'pessoa', icon: 'alarm-clock', color: 'amber' },
    { time: '05:30', end: '06:00', label: 'Arrumar / Café', category: 'pessoa', icon: 'coffee', color: 'amber' },
    { time: '06:00', end: '07:00', label: 'Transporte (áudio de estudo)', category: 'transporte', icon: 'headphones', color: 'sky' },
    { time: '07:00', end: '12:20', label: 'Escola', category: 'escola', icon: 'school', color: 'blue' },
    { time: '12:20', end: '13:30', label: 'Transporte / Almoço', category: 'transporte', icon: 'utensils', color: 'sky' },
    { time: '13:30', end: '14:20', label: 'Revisão de Exatas', category: 'cursinho', icon: 'calculator', color: 'purple' },
    { time: '14:30', end: '18:10', label: 'Aulas do Cursinho', category: 'cursinho', icon: 'graduation-cap', color: 'purple' },
    { time: '18:10', end: '20:00', label: 'Ir para casa (flashcards)', category: 'transporte', icon: 'layers', color: 'lilac' },
    { time: '20:00', end: '21:30', label: 'Exercícios de Matemática', category: 'revisao', icon: 'calculator', color: 'mint' },
    { time: '21:30', end: '22:00', label: 'Leitura ou descanso', category: 'pessoa', icon: 'book-open', color: 'amber' },
  ],
  2: [ // Quarta
    { time: '05:30', end: '05:30', label: 'Acordar', category: 'pessoa', icon: 'alarm-clock', color: 'amber' },
    { time: '05:30', end: '06:00', label: 'Arrumar / Café', category: 'pessoa', icon: 'coffee', color: 'amber' },
    { time: '06:00', end: '07:00', label: 'Transporte (áudio de estudo)', category: 'transporte', icon: 'headphones', color: 'sky' },
    { time: '07:00', end: '12:20', label: 'Escola', category: 'escola', icon: 'school', color: 'blue' },
    { time: '12:20', end: '13:30', label: 'Transporte / Almoço', category: 'transporte', icon: 'utensils', color: 'sky' },
    { time: '13:30', end: '14:20', label: 'Revisão: Exatas + Matemática', category: 'cursinho', icon: 'repeat-2', color: 'purple' },
    { time: '14:30', end: '18:10', label: 'Aulas do Cursinho', category: 'cursinho', icon: 'graduation-cap', color: 'purple' },
    { time: '18:10', end: '20:00', label: 'Ir para casa (flashcards)', category: 'transporte', icon: 'layers', color: 'lilac' },
    { time: '20:00', end: '21:30', label: 'Simulado / Exercícios', category: 'revisao', icon: 'file-text', color: 'mint' },
    { time: '21:30', end: '22:00', label: 'Leitura ou descanso', category: 'pessoa', icon: 'book-open', color: 'amber' },
  ],
  3: [ // Quinta
    { time: '05:30', end: '05:30', label: 'Acordar', category: 'pessoa', icon: 'alarm-clock', color: 'amber' },
    { time: '05:30', end: '06:00', label: 'Arrumar / Café', category: 'pessoa', icon: 'coffee', color: 'amber' },
    { time: '06:00', end: '07:00', label: 'Transporte (áudio de estudo)', category: 'transporte', icon: 'headphones', color: 'sky' },
    { time: '07:00', end: '12:20', label: 'Escola', category: 'escola', icon: 'school', color: 'blue' },
    { time: '12:20', end: '13:30', label: 'Transporte / Almoço', category: 'transporte', icon: 'utensils', color: 'sky' },
    { time: '13:30', end: '14:20', label: 'Revisão de Humanas', category: 'cursinho', icon: 'book-open', color: 'purple' },
    { time: '14:30', end: '18:10', label: 'Aulas do Cursinho', category: 'cursinho', icon: 'graduation-cap', color: 'purple' },
    { time: '18:10', end: '20:00', label: 'Ir para casa (flashcards)', category: 'transporte', icon: 'layers', color: 'lilac' },
    { time: '20:00', end: '21:30', label: 'Redação / Exercícios', category: 'revisao', icon: 'pen-tool', color: 'mint' },
    { time: '21:30', end: '22:00', label: 'Leitura ou descanso', category: 'pessoa', icon: 'book-open', color: 'amber' },
  ],
  4: [ // Sexta
    { time: '05:30', end: '05:30', label: 'Acordar', category: 'pessoa', icon: 'alarm-clock', color: 'amber' },
    { time: '05:30', end: '06:00', label: 'Arrumar / Café', category: 'pessoa', icon: 'coffee', color: 'amber' },
    { time: '06:00', end: '07:00', label: 'Transporte (áudio de estudo)', category: 'transporte', icon: 'headphones', color: 'sky' },
    { time: '07:00', end: '12:20', label: 'Escola', category: 'escola', icon: 'school', color: 'blue' },
    { time: '12:20', end: '13:30', label: 'Transporte / Almoço', category: 'transporte', icon: 'utensils', color: 'sky' },
    { time: '13:30', end: '14:20', label: 'Exercícios de_fixação', category: 'cursinho', icon: 'pencil', color: 'purple' },
    { time: '14:30', end: '18:10', label: 'Aulas do Cursinho', category: 'cursinho', icon: 'graduation-cap', color: 'purple' },
    { time: '18:10', end: '20:00', label: 'Ir para casa (flashcards)', category: 'transporte', icon: 'layers', color: 'lilac' },
    { time: '20:00', end: '21:30', label: 'Descanso / Atividade física', category: 'pessoa', icon: 'bike', color: 'amber' },
    { time: '21:30', end: '22:00', label: 'Revisão leve', category: 'revisao', icon: 'book-open', color: 'mint' },
  ],
};

const revisionSchedule = {
  0: [ // Segunda - Exatas
    { subject: 'Química', topics: ['Funções orgânicas', 'Estequiometria', 'Soluções', 'Eletroquímica', 'Termoquímica'], color: 'red' },
    { subject: 'Física', topics: ['Cinemática', 'Leis de Newton', 'Energia', 'Eletricidade', 'Óptica'], color: 'orange' },
    { subject: 'Biologia', topics: ['Ecologia', 'Fisiologia', 'Genética', 'Evolução', 'Doenças'], color: 'green' },
  ],
  1: [ // Quarta - Exatas + Matemática
    { subject: 'Química', topics: ['Funções inorgânicas', 'Ligações químicas', 'Reações químicas'], color: 'red' },
    { subject: 'Física', topics: ['Termologia', 'Ondulatória', 'Mecânica dos fluidos'], color: 'orange' },
    { subject: 'Biologia', topics: ['Citologia', 'Reprodução', 'Biotecnologia'], color: 'green' },
    { subject: 'Matemática', topics: ['Funções', 'Geometria', 'Estatística', 'Probabilidade', 'Aritmética', 'Progressões'], color: 'blue' },
  ],
  2: [ // Quinta - Humanas
    { subject: 'História', topics: ['Brasil Colônia', 'Brasil Império', 'Brasil República', 'Idade Contemporânea', 'Movimentos sociais'], color: 'amber' },
    { subject: 'Geografia', topics: ['Geografia do Brasil', 'Geopolítica', 'Clima e vegetação', 'Urbanização', 'Economia'], color: 'teal' },
    { subject: 'Literatura', topics: ['Barroco', 'Arcadismo', 'Romantismo', 'Realismo', 'Modernismo', 'Pós-modernismo'], color: 'pink' },
    { subject: 'Filosofia', topics: ['Ética', 'Lógica', 'Teoria do conhecimento', 'Filosofia política'], color: 'indigo' },
    { subject: 'Sociologia', topics: ['Desigualdade social', 'Movimentos sociais', 'Cultura e identidade', 'Trabalho'], color: 'violet' },
  ],
};

const enemContent = {
  'Biologia': {
    icon: 'leaf', color: 'green',
    topics: ['Ecologia', 'Fisiologia humana', 'Genética', 'Evolução', 'Doenças', 'Biomas brasileiros', 'Citologia', 'Reprodução e desenvolvimento', 'Biotecnologia']
  },
  'Química': {
    icon: 'flask-conical', color: 'red',
    topics: ['Funções orgânicas', 'Funções inorgânicas', 'Estequiometria', 'Soluções', 'Eletroquímica', 'Termoquímica', 'Ligações químicas', 'Modelos atômicos', 'Cinética química', 'Equilíbrio químico']
  },
  'Matemática': {
    icon: 'calculator', color: 'blue',
    topics: ['Funções (1º e 2º grau)', 'Geometria plana e espacial', 'Estatística', 'Probabilidade', 'Aritmética', 'Progressões (PA e PG)', 'Trigonometria', 'Matemática financeira', 'Análise combinatória', 'Números complexos']
  },
  'Física': {
    icon: 'atom', color: 'orange',
    topics: ['Cinemática', 'Dinâmica (Leis de Newton)', 'Energia e trabalho', 'Eletricidade', 'Termologia', 'Óptica', 'Ondulatória', 'Mecânica dos fluidos', 'Gravitação universal']
  },
  'Geografia': {
    icon: 'globe', color: 'teal',
    topics: ['Geografia do Brasil', 'Geopolítica mundial', 'Clima e vegetação', 'Urbanização', 'Economia e globalização', 'Recursos naturais', 'Agronegócio', 'Hidrografia']
  },
  'História': {
    icon: 'landmark', color: 'amber',
    topics: ['Brasil Colônia', 'Brasil Império', 'Brasil República', 'Idade Contemporânea', 'Revoluções e movimentos', 'Regimes políticos', 'Direitos humanos', 'Cidadania']
  },
  'Literatura': {
    icon: 'book-open', color: 'pink',
    topics: ['Barroco', 'Arcadismo', 'Romantismo', 'Realismo', 'Naturalismo', 'Parnasianismo', 'Simbolismo', 'Modernismo', 'Pós-modernismo', 'Tendências contemporâneas']
  },
  'Filosofia': {
    icon: 'brain', color: 'indigo',
    topics: ['Ética e moral', 'Lógica e argumentação', 'Teoria do conhecimento', 'Filosofia política', 'Estética', 'Filosofia da ciência', 'Existencialismo']
  },
  'Sociologia': {
    icon: 'users', color: 'violet',
    topics: ['Desigualdade social', 'Movimentos sociais', 'Cultura e identidade', 'Trabalho e alienação', 'Poder e política', 'Cidadania e democracia', 'Ideologia e mídia']
  },
  'Língua Portuguesa': {
    icon: 'message-circle', color: 'cyan',
    topics: ['Interpretação de texto', 'Figuras de linguagem', 'Tipologia textual', 'Coesão e coerência', 'Pontuação', 'Concordância', 'Regência', 'Crase', 'Ortografia']
  },
  'Inglês': {
    icon: 'languages', color: 'sky',
    topics: ['Interpretação de texto', 'Vocabulário', 'Gramática', 'Listening', 'Cultura e contexto']
  },
  'Artes': {
    icon: 'palette', color: 'rose',
    topics: ['Arte antiga', 'Arte medieval', 'Renascimento', 'Barroco', 'Arte moderna', 'Arte contemporânea', 'Arte brasileira', 'Arquitetura e urbanismo']
  },
};

const examsData = [
  { date: '2025-05-26', subject: 'Biologia', type: 'Prova', color: 'green' },
  { date: '2025-05-28', subject: 'Sociologia', type: 'Prova', color: 'violet' },
  { date: '2025-06-02', subject: 'Matemática', type: 'Prova', color: 'blue' },
  { date: '2025-06-05', subject: 'Geografia', type: 'Prova', color: 'teal' },
  { date: '2025-06-09', subject: 'Química', type: 'Prova', color: 'red' },
  { date: '2025-06-12', subject: 'História', type: 'Prova', color: 'amber' },
  { date: '2025-06-16', subject: 'Física', type: 'Prova', color: 'orange' },
  { date: '2025-06-20', subject: 'Português', type: 'Prova', color: 'cyan' },
  { date: '2025-06-25', subject: 'Redação', type: 'Simulado', color: 'pink' },
];

const assignmentsData = [
  { date: '2025-05-30', subject: 'Biologia', title: 'Relatório de Ecologia', color: 'green' },
  { date: '2025-06-06', subject: 'História', title: 'Seminário Brasil Colônia', color: 'amber' },
  { date: '2025-06-10', subject: 'Geografia', title: 'Mapa Mental — Urbanização', color: 'teal' },
  { date: '2025-06-15', subject: 'Sociologia', title: 'Artigo sobre desigualdade', color: 'violet' },
  { date: '2025-06-22', subject: 'Literatura', title: 'Fichamento Romantismo', color: 'pink' },
];

const competencias = [
  { num: 1, title: 'Domínio da norma-padrão', desc: 'Demonstrar domínio da modalidade escrita formal da língua portuguesa.', maxPoints: 200,
    checklist: ['Está na 3ª pessoa?', 'Usa vocabulário formal?', 'Evitou gírias e coloquialismos?', 'Pontuação correta?', 'Concordância verbal e nominal ok?'] },
  { num: 2, title: 'Compreensão da proposta', desc: 'Compreender a proposta e aplicar conceitos das várias áreas de conhecimento para desenvolver o texto dissertativo-argumentativo em prosa.', maxPoints: 200,
    checklist: ['Entendeu o tema proposto?', 'Usou repertório sociocultural?', 'Articulou conhecimentos de diferentes áreas?', 'Evitou senso comum?', 'Tese bem definida?'] },
  { num: 3, title: 'Seleção e organização de informações', desc: 'Selecionar, relacionar, organizar e interpretar informações, fatos, opiniões e argumentos em defesa de um ponto de vista.', maxPoints: 200,
    checklist: ['Argumentos são coerentes?', 'Projeto de texto claro?', 'Progressão textual lógica?', 'Conectivos adequados?', 'Cada parágrafo desenvolve uma ideia?'] },
  { num: 4, title: 'Demonstração de conhecimento dos mecanismos linguísticos', desc: 'Demonstrar conhecimento dos mecanismos linguísticos necessários para a construção da argumentação.', maxPoints: 200,
    checklist: ['Usou operadores argumentativos?', 'Relações lógicas claras?', 'Parágrafos bem articulados?', 'Evitou repetições?', 'Recursos coesivos variados?'] },
  { num: 5, title: 'Proposta de intervenção', desc: 'Elaborar proposta de intervenção para o problema abordado, respeitando os direitos humanos.', maxPoints: 200,
    checklist: ['Tem agente?', 'Tem ação?', 'Tem modo/meio?', 'Tem efeito/consequência?', 'Respeita direitos humanos?'] },
];

const flashcardsData = [
  { subject: 'Biologia', q: 'O que é ecologia?', a: 'Ecologia é o estudo das relações dos seres vivos entre si e com o ambiente em que vivem.' },
  { subject: 'Biologia', q: 'O que é fotossíntese?', a: 'Processo em que os organismos clorofilados utilizam luz solar, CO₂ e H₂O para produzir glicose e O₂.' },
  { subject: 'Biologia', q: 'O que é DNA?', a: 'Ácido desoxirribonucleico — molécula que carrega a informação genética dos seres vivos.' },
  { subject: 'Biologia', q: 'Diferença entre mitose e meiose', a: 'Mitose: divisão celular com 2 células-filhas idênticas. Meiose: divisão reducional com 4 células com metade dos cromossomos.' },
  { subject: 'Química', q: 'O que é estequiometria?', a: 'Ramo da química que calcula as quantidades de reagentes e produtos em uma reação química.' },
  { subject: 'Química', q: 'O que são funções orgânicas?', a: 'Grupos de compostos orgânicos com características químicas semelhantes (hidrocarbonetos, álcoois, ácidos etc.).' },
  { subject: 'Química', q: 'O que é eletrólise?', a: 'Processo em que uma corrente elétrica passa por uma substância, provocando reações químicas de oxirredução.' },
  { subject: 'Matemática', q: 'Fórmula de Bhaskara', a: 'x = (-b ± √(b²-4ac)) / 2a — usada para resolver equações do 2º grau.' },
  { subject: 'Matemática', q: 'O que é PA?', a: 'Progressão Aritmética — sequência onde a diferença entre termos consecutivos é constante (razão).' },
  { subject: 'Matemática', q: 'Teorema de Pitágoras', a: 'a² = b² + c² — em um triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos.' },
  { subject: 'Física', q: 'O que é velocidade média?', a: 'Vₘ = Δs/Δt — razão entre o deslocamento e o intervalo de tempo.' },
  { subject: 'Física', q: 'Leis de Newton', a: '1ª: Inércia. 2ª: F=ma. 3ª: Ação e reação.' },
  { subject: 'Física', q: 'O que é energia cinética?', a: 'Ec = ½mv² — energia que um corpo possui devido ao seu movimento.' },
  { subject: 'História', q: 'Quando o Brasil foi descoberto?', a: '1500 — chegada dos portugueses comandados por Pedro Álvares Cabral.' },
  { subject: 'História', q: 'O que foi a Abolição da Escravatura?', a: 'Lei Áurea (13/05/1888) — extinção da escravidão no Brasil, assinada pela Princesa Isabel.' },
  { subject: 'Geografia', q: 'O que é globalização?', a: 'Processo de integração econômica, política e cultural entre os países, acelerado pelas tecnologias de comunicação e transporte.' },
  { subject: 'Literatura', q: 'Características do Romantismo', a: 'Subjetivismo, idealização, escapismo, nacionalismo, sentimentalismo exagerado, tédio e melancolia.' },
  { subject: 'Filosofia', q: 'O que é ética?', a: 'Ramo da filosofia que reflete sobre os valores e princípios que guiam a conduta humana.' },
  { subject: 'Sociologia', q: 'O que é alienação segundo Marx?', a: 'Processo em que o trabalhador se torna estranho ao produto do seu trabalho, perdendo sua essência humana.' },
];

const recommendations = [
  'Hoje é dia de revisar Exatas! Foque nos temas mais cobrados no ENEM.',
  'Faça simulados de Matemática — ela representa mais pontos na prova!',
  'Revisão de Humanas hoje. Leitura ativa de resumos é mais eficiente!',
  'Dia de Português: pratique interpretação de texto e figuras de linguagem.',
  'Aproveite o transporte para ouvar podcasts educativos ou áudio de resumos.',
  'Redação toda semana! Pratique ao menos 1 texto dissertativo-argumentativo.',
  'Use flashcards nos deslocamentos para fixar fórmulas e conceitos.',
  'Intervalos são importantes: estude 50min e descanse 10min.',
  'Revise erros dos simulados — eles mostram onde você precisa melhorar.',
  'Combine matérias que você gosta com as que tem dificuldade para manter a motivação.',
];

// ===== STATE =====
let currentPage = 'dashboard';
let currentDay = new Date().getDay();
if (currentDay === 0 || currentDay === 6) currentDay = 1; // fim de semana -> segunda
currentDay = currentDay - 1; // 0=seg
if (currentDay < 0 || currentDay > 4) currentDay = 0;

let currentRevDay = 0;
let currentFlashcard = 0;
let flashcardFlipped = false;
let checkedItems = {};
let completedTopics = {};
let completedRevisions = {};

// Load from localStorage
function loadState() {
  try {
    checkedItems = JSON.parse(localStorage.getItem('sf_checked') || '{}');
    completedTopics = JSON.parse(localStorage.getItem('sf_topics') || '{}');
    completedRevisions = JSON.parse(localStorage.getItem('sf_revisions') || '{}');
    const profile = JSON.parse(localStorage.getItem('sf_profile') || '{}');
    if (profile.name) document.getElementById('userName').value = profile.name;
    if (profile.school) document.getElementById('userSchool').value = profile.school;
    if (profile.goal) document.getElementById('userGoal').value = profile.goal;
  } catch(e) {}
}

function saveState() {
  localStorage.setItem('sf_checked', JSON.stringify(checkedItems));
  localStorage.setItem('sf_topics', JSON.stringify(completedTopics));
  localStorage.setItem('sf_revisions', JSON.stringify(completedRevisions));
}

// ===== NAVIGATION =====
function navigateTo(page) {
  currentPage = page;
  document.querySelectorAll('.page-section').forEach(s => s.classList.add('hidden'));
  document.getElementById('page-' + page).classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-nav="${page}"]`)?.classList.add('active');

  const titles = {
    dashboard: 'Dashboard', agenda: 'Agenda Diária', revisoes: 'Revisões',
    enem: 'Conteúdo ENEM', redacao: 'Redação', provas: 'Provas & Trabalhos',
    flashcards: 'Flashcards', perfil: 'Perfil & Config'
  };
  document.getElementById('currentPageTitle').textContent = titles[page] || 'Dashboard';

  // Close sidebar on mobile
  if (window.innerWidth < 1024) toggleSidebar(true);

  // Render page content
  if (page === 'dashboard') renderDashboard();
  if (page === 'agenda') renderAgenda();
  if (page === 'revisoes') renderRevisions();
  if (page === 'enem') renderEnemContent();
  if (page === 'redacao') renderRedacao();
  if (page === 'provas') renderProvas();
  if (page === 'flashcards') { currentFlashcard = 0; flashcardFlipped = false; renderFlashcards(); }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleSidebar(forceClose) {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (forceClose || !sidebar.classList.contains('-translate-x-full') === false) {
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
  } else {
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
  }
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('sf_theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  lucide.createIcons();
}

// Load theme
if (localStorage.getItem('sf_theme') === 'dark') {
  document.documentElement.classList.add('dark');
}

// ===== DASHBOARD =====
function renderDashboard() {
  updateClock();
  renderDashTimeline();
  calculateDailyProgress();
  updateStats();

  // Recommendation
  const dayIndex = new Date().getDay();
  const recIndex = dayIndex % recommendations.length;
  document.getElementById('recommendation').textContent = recommendations[recIndex];
}

function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  document.getElementById('currentTime').textContent = timeStr;
  document.getElementById('currentDate').textContent = dateStr;

  // Greeting
  const hour = now.getHours();
  let greeting = 'Boa noite! 🌙';
  if (hour < 12) greeting = 'Bom dia! ☀️';
  else if (hour < 18) greeting = 'Boa tarde! 🌤';
  document.getElementById('greeting').textContent = greeting;

  // Next task
  const todaySchedule = getTodaySchedule();
  const currentTimeMinutes = hour * 60 + now.getMinutes();
  let nextTask = null;
  for (let i = 0; i < todaySchedule.length; i++) {
    const [h, m] = todaySchedule[i].time.split(':').map(Number);
    const taskTime = h * 60 + m;
    if (taskTime > currentTimeMinutes) {
      nextTask = todaySchedule[i];
      break;
    }
  }
  if (nextTask) {
    document.getElementById('nextTask').textContent = nextTask.label;
    document.getElementById('nextTaskTime').textContent = nextTask.time + ' - ' + nextTask.end;
  } else {
    document.getElementById('nextTask').textContent = 'Dia concludedo! 🎉';
    document.getElementById('nextTaskTime').textContent = 'Descanse!';
  }
}

function getTodaySchedule() {
  let dayIdx = new Date().getDay() - 1; // 0=seg
  if (dayIdx < 0 || dayIdx > 4) dayIdx = 0;
  return weeklySchedule[dayIdx] || weeklySchedule[0];
}

function renderDashTimeline() {
  const schedule = getTodaySchedule();
  const container = document.getElementById('dashTimeline');
  const now = new Date();
  const currentMins = now.getHours() * 60 + now.getMinutes();

  container.innerHTML = schedule.map((item, i) => {
    const [sh, sm] = item.time.split(':').map(Number);
    const itemStart = sh * 60 + sm;
    const [eh, em] = item.end.split(':').map(Number);
    const itemEnd = eh * 60 + em;
    const isPast = currentMins > itemEnd;
    const isCurrent = currentMins >= itemStart && currentMins <= itemEnd;
    const checkId = `dash_${i}`;

    const colorMap = {
      amber: 'bg-amber-400', sky: 'bg-sky-400', blue: 'bg-blue-500',
      purple: 'bg-purple-500', lilac: 'bg-violet-400', mint: 'bg-emerald-500',
    };
    const dotColor = colorMap[item.color] || 'bg-gray-400';

    return `
      <div class="timeline-item flex items-start gap-3 py-2 ${isPast ? 'opacity-50' : ''} ${isCurrent ? 'ring-2 ring-primary-300 dark:ring-primary-700 rounded-lg px-2 -ml-1' : ''}">
        <div class="timeline-dot ${dotColor} ${isPast ? 'ring-2 ring-green-400' : ''}"></div>
        <div class="flex-1 flex items-center gap-3">
          <span class="text-xs font-mono text-gray-500 w-24 flex-shrink-0">${item.time} - ${item.end}</span>
          <span class="text-sm font-medium flex-1 ${isCurrent ? 'text-primary-600 dark:text-primary-400 font-bold' : ''}">${item.label}</span>
          ${isPast ? '<span class="text-xs text-green-500 font-medium">✓</span>' : ''}
          ${isCurrent ? '<span class="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 px-2 py-0.5 rounded-full font-semibold">AGORA</span>' : ''}
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

function calculateDailyProgress() {
  const schedule = getTodaySchedule();
  const now = new Date();
  const currentMins = now.getHours() * 60 + now.getMinutes();

  const dayStart = 5 * 60 + 30; // 05:30
  const dayEnd = 22 * 60; // 22:00
  const totalMins = dayEnd - dayStart;
  const elapsed = Math.max(0, Math.min(currentMins - dayStart, totalMins));
  const progress = Math.round((elapsed / totalMins) * 100);

  document.getElementById('dailyProgress').textContent = progress + '%';
  document.getElementById('dailyProgressBar').style.width = progress + '%';
}

function updateStats() {
  const topicCount = Object.values(completedTopics).filter(Boolean).length;
  const totalTopics = Object.keys(enemContent).reduce((sum, k) => sum + enemContent[k].topics.length, 0);
  document.getElementById('dashExamCount').textContent = examsData.length;
  document.getElementById('dashFlashCount').textContent = flashcardsData.length;
  const revCount = Object.values(completedRevisions).filter(Boolean).length;
  document.getElementById('dashRevisionCount').textContent = revCount;
}

// ===== AGENDA =====
function selectDay(day) {
  currentDay = day;
  document.querySelectorAll('.day-btn').forEach((b, i) => {
    b.classList.toggle('active', i === day);
  });
  renderAgenda();
}

function renderAgenda() {
  // Select today
  document.querySelectorAll('.day-btn').forEach((b, i) => b.classList.toggle('active', i === currentDay));

  const schedule = weeklySchedule[currentDay] || weeklySchedule[0];
  const container = document.getElementById('agendaTimeline');
  const now = new Date();
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const isToday = currentDay === (now.getDay() - 1 >= 0 && now.getDay() - 1 <= 4 ? now.getDay() - 1 : 0);

  container.innerHTML = schedule.map((item, i) => {
    const [sh, sm] = item.time.split(':').map(Number);
    const itemStart = sh * 60 + sm;
    const [eh, em] = item.end.split(':').map(Number);
    const itemEnd = eh * 60 + em;
    const isPast = isToday && currentMins > itemEnd;
    const isCurrent = isToday && currentMins >= itemStart && currentMins <= itemEnd;

    const colorMap = {
      amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800', dot: 'bg-amber-400', text: 'text-amber-700 dark:text-amber-300' },
      sky: { bg: 'bg-sky-50 dark:bg-sky-900/20', border: 'border-sky-200 dark:border-sky-800', dot: 'bg-sky-400', text: 'text-sky-700 dark:text-sky-300' },
      blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800', dot: 'bg-blue-500', text: 'text-blue-700 dark:text-blue-300' },
      purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-200 dark:border-purple-800', dot: 'bg-purple-500', text: 'text-purple-700 dark:text-purple-300' },
      lilac: { bg: 'bg-violet-50 dark:bg-violet-900/20', border: 'border-violet-200 dark:border-violet-800', dot: 'bg-violet-400', text: 'text-violet-700 dark:text-violet-300' },
      mint: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-800', dot: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-300' },
    };
    const c = colorMap[item.color] || colorMap.blue;

    const checkId = `check_${currentDay}_${i}`;
    const isChecked = checkedItems[checkId];

    return `
      <div class="flex items-start gap-4 p-4 rounded-xl ${c.bg} border ${c.border} ${isPast ? 'opacity-60' : ''} ${isCurrent ? 'ring-2 ring-primary-400' : ''}" data-check="${checkId}">
        <div class="flex-shrink-0 w-3 h-3 ${c.dot} rounded-full mt-1.5"></div>
        <div class="flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-mono ${c.text}">${item.time} - ${item.end}</span>
            ${isCurrent ? '<span class="text-xs bg-primary-500 text-white px-2 py-0.5 rounded-full font-semibold">AGORA</span>' : ''}
          </div>
          <p class="font-semibold mt-1">${item.label}</p>
          <span class="text-xs ${c.text} uppercase tracking-wider">${item.category}</span>
        </div>
        <input type="checkbox" class="custom-check" ${isChecked ? 'checked' : ''} onchange="toggleCheck('${checkId}')">
      </div>
    `;
  }).join('');

  // Checklist
  const checkContainer = document.getElementById('checklistContainer');
  checkContainer.innerHTML = schedule.map((item, i) => {
    const checkId = `check_${currentDay}_${i}`;
    const isChecked = checkedItems[checkId];
    return `
      <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition ${isChecked ? 'line-through opacity-50' : ''}">
        <input type="checkbox" class="custom-check" ${isChecked ? 'checked' : ''} onchange="toggleCheck('${checkId}')">
        <span class="text-xs font-mono text-gray-500 w-24">${item.time} - ${item.end}</span>
        <span class="text-sm">${item.label}</span>
      </label>
    `;
  }).join('');

  // Weekly table
  renderWeeklyTable();
}

function toggleCheck(id) {
  checkedItems[id] = !checkedItems[id];
  saveState();
  renderAgenda();
  showToast(checkedItems[id] ? 'Tarefa marcada! ✓' : 'Tarefa desmarcada');
}

function renderWeeklyTable() {
  const times = ['05:30', '06:00', '07:00', '12:20', '13:30', '14:30', '18:10', '20:00', '21:30'];
  const labels = ['Acordar', 'Transporte', 'Escola', 'Almoço', 'Estudo', 'Cursinho', 'Transporte', 'Casa', 'Noite'];
  const tbody = document.getElementById('weeklyBody');

  tbody.innerHTML = times.map((time, i) => {
    return `
      <tr class="border-b border-gray-100 dark:border-gray-800">
        <td class="py-2 px-3 text-xs font-mono text-gray-500">${time}</td>
        ${[0,1,2,3,4].map(d => {
          const items = weeklySchedule[d].filter(item => item.time === time);
          if (items.length > 0) {
            return `<td class="py-2 px-3"><span class="text-xs px-2 py-1 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 font-medium">${items[0].label.substring(0, 20)}</span></td>`;
          }
          return '<td class="py-2 px-3 text-xs text-gray-400">—</td>';
        }).join('')}
      </tr>
    `;
  }).join('');
}

// ===== REVISIONS =====
function selectRevisionDay(day) {
  currentRevDay = day;
  document.querySelectorAll('.rev-day-btn').forEach((b, i) => b.classList.toggle('active', i === day));
  renderRevisions();
}

function renderRevisions() {
  document.querySelectorAll('.rev-day-btn').forEach((b, i) => b.classList.toggle('active', i === currentRevDay));

  const revisions = revisionSchedule[currentRevDay] || [];
  const container = document.getElementById('revisionCards');

  container.innerHTML = revisions.map(rev => {
    const colorMap = {
      red: { bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800', text: 'text-red-700 dark:text-red-300', accent: 'bg-red-500' },
      orange: { bg: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-800', text: 'text-orange-700 dark:text-orange-300', accent: 'bg-orange-500' },
      green: { bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800', text: 'text-green-700 dark:text-green-300', accent: 'bg-green-500' },
      blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800', text: 'text-blue-700 dark:text-blue-300', accent: 'bg-blue-500' },
      amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800', text: 'text-amber-700 dark:text-amber-300', accent: 'bg-amber-500' },
      teal: { bg: 'bg-teal-50 dark:bg-teal-900/20', border: 'border-teal-200 dark:border-teal-800', text: 'text-teal-700 dark:text-teal-300', accent: 'bg-teal-500' },
      pink: { bg: 'bg-pink-50 dark:bg-pink-900/20', border: 'border-pink-200 dark:border-pink-800', text: 'text-pink-700 dark:text-pink-300', accent: 'bg-pink-500' },
      indigo: { bg: 'bg-indigo-50 dark:bg-indigo-900/20', border: 'border-indigo-200 dark:border-indigo-800', text: 'text-indigo-700 dark:text-indigo-300', accent: 'bg-indigo-500' },
      violet: { bg: 'bg-violet-50 dark:bg-violet-900/20', border: 'border-violet-200 dark:border-violet-800', text: 'text-violet-700 dark:text-violet-300', accent: 'bg-violet-500' },
    };
    const c = colorMap[rev.color] || colorMap.blue;

    const revId = `rev_${currentRevDay}_${rev.subject}`;
    const isComplete = completedRevisions[revId];

    return `
      <div class="${c.bg} border ${c.border} rounded-2xl p-5" data-rev-id="${revId}">
        <div class="flex items-center justify-between mb-3">
          <h4 class="font-bold ${c.text}">${rev.subject}</h4>
          <input type="checkbox" class="custom-check" ${isComplete ? 'checked' : ''} onchange="toggleRevision('${revId}')">
        </div>
        <div class="space-y-1">
          ${rev.topics.map(t => `<p class="text-sm ${c.text}">• ${t}</p>`).join('')}
        </div>
        <div class="mt-3 h-1.5 ${c.accent} rounded-full opacity-30"></div>
      </div>
    `;
  }).join('');

  // Monthly tracker
  renderMonthlyTracker();
}

function toggleRevision(id) {
  completedRevisions[id] = !completedRevisions[id];
  saveState();
  renderRevisions();
  showToast(completedRevisions[id] ? 'Revisão marcada como concluída! ✓' : 'Revisão desmarcada');
}

function renderMonthlyTracker() {
  const tbody = document.getElementById('monthlyTracker');
  const allSubjects = [...new Set([...revisionSchedule[0], ...revisionSchedule[1], ...revisionSchedule[2]].map(r => r.subject))];
  const months = ['Maio', 'Junho', 'Julho'];

  tbody.innerHTML = allSubjects.map(subj => {
    return `
      <tr class="border-b border-gray-100 dark:border-gray-800">
        <td class="py-2 px-3 font-medium text-sm">${subj}</td>
        ${months.map((m, mi) => {
          const key = `month_${subj}_${mi}`;
          const checked = completedRevisions[key];
          return `<td class="py-2 px-3 text-center"><input type="checkbox" class="custom-check" ${checked ? 'checked' : ''} onchange="toggleRevision('${key}')"></td>`;
        }).join('')}
      </tr>
    `;
  }).join('');
}

// ===== ENEM CONTENT =====
function renderEnemContent() {
  // Populate filter
  const filter = document.getElementById('enemFilter');
  filter.innerHTML = '<option value="all">Todas as matérias</option>';
  Object.keys(enemContent).forEach(k => {
    filter.innerHTML += `<option value="${k}">${k}</option>`;
  });

  filterEnemContent();
}

function filterEnemContent() {
  const search = (document.getElementById('enemSearch').value || '').toLowerCase();
  const filter = document.getElementById('enemFilter').value;

  let subjects = Object.keys(enemContent);
  if (filter !== 'all') subjects = [filter];

  const container = document.getElementById('enemSubjects');
  let totalCount = 0;
  let completedCount = 0;

  container.innerHTML = subjects.map(subj => {
    const data = enemContent[subj];
    const topics = data.topics.filter(t => t.toLowerCase().includes(search));

    if (topics.length === 0 && search) return '';

    const completedInSubject = topics.filter(t => completedTopics[`${subj}_${t}`]).length;
    totalCount += data.topics.length;
    completedCount += data.topics.filter(t => completedTopics[`${subj}_${t}`]).length;

    const progress = Math.round((completedInSubject / topics.length) * 100);

    const colorMap = {
      green: { bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800', text: 'text-green-700 dark:text-green-300', bar: 'bg-green-500' },
      red: { bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800', text: 'text-red-700 dark:text-red-300', bar: 'bg-red-500' },
      blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800', text: 'text-blue-700 dark:text-blue-300', bar: 'bg-blue-500' },
      orange: { bg: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-800', text: 'text-orange-700 dark:text-orange-300', bar: 'bg-orange-500' },
      teal: { bg: 'bg-teal-50 dark:bg-teal-900/20', border: 'border-teal-200 dark:border-teal-800', text: 'text-teal-700 dark:text-teal-300', bar: 'bg-teal-500' },
      amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800', text: 'text-amber-700 dark:text-amber-300', bar: 'bg-amber-500' },
      pink: { bg: 'bg-pink-50 dark:bg-pink-900/20', border: 'border-pink-200 dark:border-pink-800', text: 'text-pink-700 dark:text-pink-300', bar: 'bg-pink-500' },
      indigo: { bg: 'bg-indigo-50 dark:bg-indigo-900/20', border: 'border-indigo-200 dark:border-indigo-800', text: 'text-indigo-700 dark:text-indigo-300', bar: 'bg-indigo-500' },
      violet: { bg: 'bg-violet-50 dark:bg-violet-900/20', border: 'border-violet-200 dark:border-violet-800', text: 'text-violet-700 dark:text-violet-300', bar: 'bg-violet-500' },
      cyan: { bg: 'bg-cyan-50 dark:bg-cyan-900/20', border: 'border-cyan-200 dark:border-cyan-800', text: 'text-cyan-700 dark:text-cyan-300', bar: 'bg-cyan-500' },
      sky: { bg: 'bg-sky-50 dark:bg-sky-900/20', border: 'border-sky-200 dark:border-sky-800', text: 'text-sky-700 dark:text-sky-300', bar: 'bg-sky-500' },
      rose: { bg: 'bg-rose-50 dark:bg-rose-900/20', border: 'border-rose-200 dark:border-rose-800', text: 'text-rose-700 dark:text-rose-300', bar: 'bg-rose-500' },
    };
    const c = colorMap[data.color] || colorMap.blue;

    return `
      <div class="bg-white dark:bg-gray-900 rounded-2xl border ${c.border} p-5 overflow-hidden">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 ${c.bg} rounded-xl flex items-center justify-center">
              <i data-lucide="${data.icon}" class="w-5 h-5 ${c.text}"></i>
            </div>
            <div>
              <h4 class="font-bold">${subj}</h4>
              <p class="text-xs text-gray-500">${completedInSubject}/${topics.length} tópicos</p>
            </div>
          </div>
          <span class="text-sm font-bold ${c.text}">${progress}%</span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
          <div class="${c.bar} rounded-full h-2 transition-all" style="width:${progress}%"></div>
        </div>
        <div class="space-y-2">
          ${topics.map(t => {
            const topicKey = `${subj}_${t}`;
            const isDone = completedTopics[topicKey];
            return `
              <label class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition ${isDone ? 'line-through opacity-50' : ''}">
                <input type="checkbox" class="custom-check" ${isDone ? 'checked' : ''} onchange="toggleTopic('${topicKey}')">
                <span class="text-sm">${t}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  // Overall progress
  const totalOverall = Object.values(enemContent).reduce((s, d) => s + d.topics.length, 0);
  const completedOverall = Object.keys(completedTopics).filter(k => completedTopics[k]).length;
  const overallPct = Math.round((completedOverall / totalOverall) * 100);
  document.getElementById('enemProgressText').textContent = overallPct + '%';
  document.getElementById('enemProgressBar').style.width = overallPct + '%';

  lucide.createIcons();
}

function toggleTopic(key) {
  completedTopics[key] = !completedTopics[key];
  saveState();
  filterEnemContent();
  showToast(completedTopics[key] ? 'Tópico concluído! ✓' : 'Tópico desmarcado');
}

// ===== REDAÇÃO =====
function renderRedacao() {
  const container = document.getElementById('competenciasContainer');
  container.innerHTML = competencias.map(comp => {
    return `
      <div class="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 bg-rose-100 dark:bg-rose-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <span class="text-lg font-bold text-rose-600 dark:text-rose-400">${comp.num}</span>
          </div>
          <div class="flex-1">
            <h4 class="font-bold text-sm">${comp.title}</h4>
            <p class="text-xs text-gray-500 mt-1">${comp.desc}</p>
            <p class="text-xs font-semibold text-rose-600 dark:text-rose-400 mt-1">Máximo: ${comp.maxPoints} pontos</p>
            <div class="mt-3 space-y-1">
              ${comp.checklist.map((item, i) => {
                const key = `comp_${comp.num}_${i}`;
                const checked = completedTopics[key];
                return `
                  <label class="flex items-center gap-2 cursor-pointer ${checked ? 'line-through opacity-50' : ''}">
                    <input type="checkbox" class="custom-check" ${checked ? 'checked' : ''} onchange="toggleTopic('${key}'); renderRedacao();">
                    <span class="text-xs">${item}</span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function countWords() {
  const text = document.getElementById('redacaoTexto').value;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  document.getElementById('wordCount').textContent = words + ' palavras';
}

function evaluateEssay() {
  const text = document.getElementById('redacaoTexto').value;
  if (text.trim().length < 50) {
    showToast('Escreva pelo menos 50 caracteres para avaliar!');
    return;
  }

  const words = text.trim().split(/\s+/).length;
  const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0);
  let score = 0;
  const details = [];

  // C1 - Norma padrão
  let c1 = 120;
  if (words >= 15 && words <= 30) c1 = 80;
  else if (words > 30) c1 += 40;
  if (text.includes(',') || text.includes('.')) c1 += 20;
  c1 = Math.min(c1, 200);
  details.push({ comp: 'Competência 1 — Norma-padrão', score: c1, max: 200 });

  // C2 - Proposta
  let c2 = 140;
  if (paragraphs.length >= 3) c2 += 30;
  if (text.toLowerCase().includes('import') || text.toLowerCase().includes('necess')) c2 += 20;
  c2 = Math.min(c2, 200);
  details.push({ comp: 'Competência 2 — Proposta', score: c2, max: 200 });

  // C3 - Argumentação
  let c3 = 120;
  if (paragraphs.length >= 4) c3 += 40;
  if (text.includes('portanto') || text.includes('além disso') || text.includes('contudo')) c3 += 30;
  c3 = Math.min(c3, 200);
  details.push({ comp: 'Competência 3 — Argumentação', score: c3, max: 200 });

  // C4 - Mecanismos linguísticos
  let c4 = 120;
  const connectors = ['portanto', 'entretanto', 'contudo', 'além disso', 'porém', 'pois', 'logo', 'assim', 'dessa forma', 'nesse sentido'];
  const connCount = connectors.filter(c => text.toLowerCase().includes(c)).length;
  c4 += Math.min(connCount * 15, 60);
  c4 = Math.min(c4, 200);
  details.push({ comp: 'Competência 4 — Mecanismos', score: c4, max: 200 });

  // C5 - Intervenção
  let c5 = 80;
  if (text.toLowerCase().includes('governo') || text.toLowerCase().includes('estado') || text.toLowerCase().includes('sociedade')) c5 += 40;
  if (text.toLowerCase().includes('para que') || text.toLowerCase().includes('a fim de') || text.toLowerCase().includes('de modo que')) c5 += 40;
  if (text.toLowerCase().includes('direitos humanos') || text.toLowerCase().includes('cidadania')) c5 += 30;
  c5 = Math.min(c5, 200);
  details.push({ comp: 'Competência 5 — Intervenção', score: c5, max: 200 });

  const total = c1 + c2 + c3 + c4 + c5;

  const resultDiv = document.getElementById('essayResult');
  const contentDiv = document.getElementById('essayResultContent');
  resultDiv.classList.remove('hidden');

  let totalClass = total >= 800 ? 'text-green-600' : total >= 600 ? 'text-blue-600' : total >= 400 ? 'text-amber-600' : 'text-red-600';

  contentDiv.innerHTML = `
    <div class="text-center mb-6">
      <p class="text-6xl font-bold ${totalClass}">${total}</p>
      <p class="text-sm text-gray-500 mt-1">de 1000 pontos</p>
      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mt-3">
        <div class="bg-gradient-to-r from-rose-500 to-amber-400 rounded-full h-3 transition-all" style="width:${total/10}%"></div>
      </div>
    </div>
    <div class="space-y-3">
      ${details.map(d => {
        const pct = Math.round((d.score / d.max) * 100);
        return `
          <div>
            <div class="flex items-center justify-between text-sm">
              <span>${d.comp}</span>
              <span class="font-semibold">${d.score}/${d.max}</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
              <div class="bg-primary-500 rounded-full h-2 transition-all" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
    <div class="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
      <p class="text-sm text-amber-800 dark:text-amber-300"><strong>💡 Dica:</strong> Esta é uma avaliação aproximada. Para uma nota mais precisa, peça para um professor ou use plataformas especializadas em redação ENEM.</p>
    </div>
  `;
}

function clearEssay() {
  document.getElementById('redacaoTexto').value = '';
  document.getElementById('redacaoTema').value = '';
  document.getElementById('wordCount').textContent = '0 palavras';
  document.getElementById('essayResult').classList.add('hidden');
}

// ===== PROVAS =====
function renderProvas() {
  const examsList = document.getElementById('examsList');
  examsList.innerHTML = examsData.map(exam => {
    const date = new Date(exam.date + 'T00:00:00');
    const dateStr = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
    const now = new Date();
    const diff = Math.ceil((date - now) / (1000 * 60 * 60 * 24));
    const urgency = diff <= 3 ? 'border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800' : diff <= 7 ? 'border-amber-300 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900';

    return `
      <div class="border ${urgency} rounded-xl p-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-${exam.color}-100 dark:bg-${exam.color}-900/30 rounded-xl flex items-center justify-center">
            <i data-lucide="file-text" class="w-5 h-5 text-${exam.color}-600 dark:text-${exam.color}-400"></i>
          </div>
          <div>
            <p class="font-semibold text-sm">${exam.subject}</p>
            <p class="text-xs text-gray-500">${dateStr} • ${exam.type}</p>
          </div>
        </div>
        <div class="text-right">
          ${diff > 0 ? `<span class="text-xs font-bold ${diff <= 3 ? 'text-red-600' : diff <= 7 ? 'text-amber-600' : 'text-gray-500'}">${diff}d</span>` : '<span class="text-xs font-bold text-red-600">Hoje!</span>'}
        </div>
      </div>
    `;
  }).join('');

  const assignList = document.getElementById('assignmentsList');
  assignList.innerHTML = assignmentsData.map(ass => {
    const date = new Date(ass.date + 'T00:00:00');
    const dateStr = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
    return `
      <div class="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center justify-between bg-white dark:bg-gray-900">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-${ass.color}-100 dark:bg-${ass.color}-900/30 rounded-xl flex items-center justify-center">
            <i data-lucide="clipboard-list" class="w-5 h-5 text-${ass.color}-600 dark:text-${ass.color}-400"></i>
          </div>
          <div>
            <p class="font-semibold text-sm">${ass.title}</p>
            <p class="text-xs text-gray-500">${ass.subject} • Entrega: ${dateStr}</p>
          </div>
        </div>
        <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400"></i>
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

// ===== FLASHCARDS =====
function loadFlashcards() {
  currentFlashcard = 0;
  flashcardFlipped = false;
  renderFlashcards();
}

function renderFlashcards() {
  const subject = document.getElementById('flashcardSubject').value;
  let cards = flashcardsData;

  // Populate subject filter
  const select = document.getElementById('flashcardSubject');
  const subjects = [...new Set(flashcardsData.map(f => f.subject))];
  if (select.options.length <= 1) {
    subjects.forEach(s => {
      select.innerHTML += `<option value="${s}">${s}</option>`;
    });
  }

  if (subject !== 'all') {
    cards = flashcardsData.filter(f => f.subject === subject);
  }

  if (cards.length === 0) { currentFlashcard = 0; return; }
  if (currentFlashcard >= cards.length) currentFlashcard = 0;

  const card = cards[currentFlashcard];
  document.getElementById('flashcardQuestion').textContent = card.q;
  document.getElementById('flashcardAnswer').textContent = card.a;
  document.getElementById('flashcardSubjectLabel').textContent = card.subject;
  document.getElementById('flashcardCounter').textContent = `${currentFlashcard + 1}/${cards.length}`;

  // Reset flip
  document.getElementById('flashcardInner').classList.remove('flipped');
  flashcardFlipped = false;

  // Progress
  const progressContainer = document.getElementById('flashcardProgress');
  const subjectGroups = {};
  cards.forEach(c => {
    if (!subjectGroups[c.subject]) subjectGroups[c.subject] = { total: 0, known: 0 };
    subjectGroups[c.subject].total++;
    // Just show total for now
  });

  progressContainer.innerHTML = Object.entries(subjectGroups).map(([subj, data]) => {
    const pct = Math.round((data.known / data.total) * 100);
    return `
      <div>
        <div class="flex items-center justify-between text-sm mb-1">
          <span class="font-medium">${subj}</span>
          <span class="text-gray-500">${data.total} cartões</span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div class="bg-gradient-to-r from-lavender-400 to-primary-400 rounded-full h-2" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function flipFlashcard() {
  flashcardFlipped = !flashcardFlipped;
  document.getElementById('flashcardInner').classList.toggle('flipped');
}

function nextFlashcard() {
  const subject = document.getElementById('flashcardSubject').value;
  let cards = subject !== 'all' ? flashcardsData.filter(f => f.subject === subject) : flashcardsData;
  currentFlashcard = (currentFlashcard + 1) % cards.length;
  flashcardFlipped = false;
  renderFlashcards();
}

function prevFlashcard() {
  const subject = document.getElementById('flashcardSubject').value;
  let cards = subject !== 'all' ? flashcardsData.filter(f => f.subject === subject) : flashcardsData;
  currentFlashcard = (currentFlashcard - 1 + cards.length) % cards.length;
  flashcardFlipped = false;
  renderFlashcards();
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = msg;
  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');
  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 2000);
}

// ===== PROFILE / EXPORT =====
function saveProfile() {
  const profile = {
    name: document.getElementById('userName').value,
    school: document.getElementById('userSchool').value,
    goal: document.getElementById('userGoal').value,
  };
  localStorage.setItem('sf_profile', JSON.stringify(profile));
  showToast('Perfil salvo!');
}

function toggleNotifications() {
  const btn = document.getElementById('notifToggle');
  const dot = btn.querySelector('div');
  btn.classList.toggle('bg-primary-500');
  btn.classList.toggle('bg-gray-300');
  dot.classList.toggle('left-0.5');
  dot.classList.toggle('left-6.5');
  // Just a visual toggle
}

function exportWeeklyPDF() {
  window.print();
}

function resetProgress() {
  if (confirm('Tem certeza que deseja resetar todo o progresso?')) {
    checkedItems = {};
    completedTopics = {};
    completedRevisions = {};
    saveState();
    navigateTo(currentPage);
    showToast('Progresso resetado!');
  }
}

// ===== INIT =====
function init() {
  loadState();
  navigateTo('dashboard');

  // Clock update
  setInterval(updateClock, 30000);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'f' && e.altKey) { flipFlashcard(); e.preventDefault(); }
    if (e.key === 'n' && e.altKey) { nextFlashcard(); e.preventDefault(); }
    if (e.key === 'p' && e.altKey) { prevFlashcard(); e.preventDefault(); }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  init();
  lucide.createIcons();
});

// Make sure lucide icons are refreshed after any dynamic render
const originalInnerHTML = Element.prototype.innerHTML;
const observer = new MutationObserver(() => {
  lucide.createIcons();
});
observer.observe(document.body, { childList: true, subtree: true });