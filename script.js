// POPUPLAR
function showPopup(popupId) {
  document.getElementById(popupId).style.display = "block";
}

function closePopup() {
  document.querySelectorAll('.popup').forEach(popup => {
    popup.style.display = 'none';
  });
}

// SLIDER
let currentSlide = 0;
function showSlide(index) {
  const totalSlides = document.querySelectorAll('.slide').length;
  currentSlide = (index + totalSlides) % totalSlides;
  document.getElementById('slider').style.transform = `translateX(-${currentSlide * 100}%)`;
}

// QUIZ
function checkAnswers() {
  const answers = { question1: 'b', question2: 'a', question3: 'b' };
  let score = 0;
  const form = document.getElementById('quiz-form');
  Object.keys(answers).forEach((q, i) => {
    const selected = form.querySelector(`input[name="${q}"]:checked`);
    if (selected && selected.value === answers[q]) score++;
  });
  const totalQuestions = Object.keys(answers).length;
  const percentage = ((score / totalQuestions) * 100).toFixed(2);
  document.getElementById('result-text').textContent = `Cevapladığınız ${score} doğru soruyla %${percentage} başarı sağladınız.`;
  document.getElementById('quiz-results').style.display = 'block';
}

// Görevler listesi
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// HTML öğeleri
const taskTitleInput = document.getElementById('task-title');
const taskDescriptionInput = document.getElementById('task-description');
const addTaskButton = document.getElementById('add-task-button');
const taskList = document.getElementById('task-list');

// Görev ekleme
addTaskButton.addEventListener('click', () => {
  const title = taskTitleInput.value.trim();
  const description = taskDescriptionInput.value.trim();

  if (!title || !description) {
    alert('Lütfen tüm alanları doldurun.');
    return;
  }

  const newTask = {
    id: Date.now(),
    title,
    description
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  // Formu temizle
  taskTitleInput.value = '';
  taskDescriptionInput.value = '';
});

// Görevleri görüntüleme
function renderTasks() {
  taskList.innerHTML = ''; // Önceki görevleri temizle
  tasks.forEach(task => {
    const taskCard = document.createElement('div');
    taskCard.classList.add('task-card');
    taskCard.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <button class="delete-task" data-id="${task.id}">Sil</button>
      <button class="edit-task" data-id="${task.id}">Düzenle</button>
    `;

    // Silme düğmesine tıklanırsa görev silinir
    taskCard.querySelector('.delete-task').addEventListener('click', () => {
      deleteTask(task.id);
    });

    // Düzenleme düğmesine tıklanırsa görev düzenlenir
    taskCard.querySelector('.edit-task').addEventListener('click', () => {
      editTask(task.id);
    });

    taskList.appendChild(taskCard);
  });
}





// Görev silme işlemi
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

// Görev düzenleme işlemi
function editTask(id) {
  const task = tasks.find(task => task.id === id);
  if (task) {
    taskTitleInput.value = task.title;
    taskDescriptionInput.value = task.description;

    // Görev silinebilir veya düzenlenebilir
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
  }
}

// Görevleri localStorage'a kaydetme
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Sayfa ilk yüklendiğinde görevleri görüntüle
renderTasks();





document.addEventListener('DOMContentLoaded', function () {
  let currentIndex = 0;
  const slides = document.querySelectorAll('.slider-item');
  const totalSlides = slides.length;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) {
        slide.classList.add('active');
      }
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
  }

  // Initial slide display
  showSlide(currentIndex);

  // Change slide every 5 seconds
  setInterval(nextSlide, 5000);
});



let assistants = [];

document.getElementById('assistantForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  let assistantName = document.getElementById('assistantName').value;
  let day = document.getElementById('day').value;
  let department = document.getElementById('department').value;

  // Yeni asistanı listeye ekle
  assistants.push({ name: assistantName, day: day, department: department });

  // Asistanları güncelleyerek takvimi oluştur
  createCalendar();
});

function createCalendar() {
  // Burada takvim verisini oluşturmak için JavaScript'i kullanabilirsiniz.
  // Örneğin, her gün 3 bölümde 1'er asistan olacak şekilde düzenleme yapılacak.

  // Takvimi göstermek için UI üzerinde güncelleme yapabilirsiniz.
  let calendar = document.getElementById('calendar');
  calendar.innerHTML = ''; // Önceki takvim verisini temizle

  // Asistanları bölüm bazında günlere göre yerleştir
  assistants.forEach(assistant => {
    let div = document.createElement('div');
    div.className = 'day-entry';
    div.innerHTML = `${assistant.day}: ${assistant.department} - ${assistant.name}`;
    calendar.appendChild(div);
  });
}


document.getElementById("assistantForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Form verilerini al
  const assistantName = document.getElementById("assistantName").value;
  const day = document.getElementById("day").value;
  const department = document.getElementById("department").value;

  // Asistan bilgilerini kaydet
  addToCalendar(assistantName, day, department);
});

let calendarData = [];

function addToCalendar(name, day, department) {
  // Kaydedilen veriyi takvime ekleyelim
  calendarData.push({ name, day, department });

  // Takvimi yeniden render et
  renderCalendar();
}

function renderCalendar() {
  const calendarContainer = document.getElementById("calendarContainer");
  calendarContainer.innerHTML = ''; // Önceki takvim verilerini temizle

  const calendarTable = document.createElement("table");
  calendarTable.innerHTML = `
    <thead>
      <tr>
        <th>Gün</th>
        <th>Asistan</th>
        <th>Bölüm</th>
      </tr>
    </thead>
    <tbody>
      ${calendarData.map(entry => `
        <tr>
          <td>${entry.day}</td>
          <td>${entry.name}</td>
          <td>${entry.department}</td>
        </tr>
      `).join('')}
    </tbody>
  `;

  calendarContainer.appendChild(calendarTable);
}

