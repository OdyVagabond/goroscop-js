const compatibilityTable = [
  [3, 2, 4, 2, 5, 1, 3, 2, 5, 3, 2, 1], // овен
  [2, 3, 1, 4, 1, 5, 2, 4, 3, 2, 5, 4], // телец
  [4, 1, 3, 2, 5, 2, 4, 1, 3, 5, 2, 3], // близнецы
  [2, 4, 2, 3, 1, 5, 2, 4, 2, 3, 5, 5], // рак
  [5, 1, 5, 1, 3, 1, 5, 1, 4, 5, 2, 3], // лев
  [1, 5, 2, 5, 1, 3, 2, 5, 3, 1, 4, 5], // дева
  [3, 2, 4, 2, 5, 2, 3, 1, 5, 3, 2, 1], // весы
  [2, 4, 1, 4, 1, 5, 1, 3, 3, 2, 5, 4], // скорпион
  [5, 3, 3, 2, 4, 3, 5, 3, 3, 5, 3, 4], // стрелец
  [3, 2, 5, 3, 5, 1, 3, 2, 5, 3, 3, 1], // козерог
  [2, 5, 2, 5, 2, 4, 2, 5, 3, 3, 3, 4], // водолей
  [1, 4, 3, 5, 3, 5, 1, 4, 4, 1, 4, 3], // рыбы
];

const signs = [
  "овен", "телец", "близнецы", "рак", "лев", "дева",
  "весы", "скорпион", "стрелец", "козерог", "водолей", "рыбы"
];

const descriptions = {
  1: "Низкая совместимость: около 20%",
  2: "Средняя совместимость: около 40%",
  3: "Хорошая совместимость: около 60%",
  4: "Высокая совместимость: около 80%",
  5: "Идеальная совместимость: около 100%",
};
function getColor(index) {
  const percentage = (index - 1) / 4; 
  const redValue = Math.round(255 * (1 - percentage)); 
  const greenValue = Math.round(255 * percentage); 
  return `rgb(${redValue}, ${greenValue}, 0)`; 
}
function checkCompatibility() {
  const sign1 = document.getElementById("sign1").value.trim().toLowerCase();
  const sign2 = document.getElementById("sign2").value.trim().toLowerCase();

  if (!sign1 || !sign2) {
    document.getElementById("result").textContent = "Выберите оба знака для проверки совместимости.";
    return;
  }

  const index1 = signs.indexOf(sign1);
  const index2 = signs.indexOf(sign2);

  if (index1 === -1 || index2 === -1) {
    document.getElementById("result").textContent = "Указан один или оба некорректных знака. Повторите попытку ввода.";
    return;
  }


  const compatibilityIndex = compatibilityTable[index1][index2];
  const description = descriptions[compatibilityIndex];
console.log(description)
  document.getElementById("result").textContent = `Совместимость ${sign1} и ${sign2}: ${description}`;
  const colorChange = document.getElementById("colorChange");
  colorChange.textContent = description;
  colorChange.style.color = getColor(compatibilityIndex);
}

const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  menu.classList.toggle('active');
});


const tarotCards = [
  { id: 0, name: "Шут" },
  { id: 1, name: "Маг" },
  { id: 2, name: "Верховная Жрица" },
  { id: 3, name: "Императрица" },
  { id: 4, name: "Император" },
  { id: 5, name: "Иерофант" },
  { id: 6, name: "Влюбленные" },
  { id: 7, name: "Колесница" },
  { id: 8, name: "Сила" },
  { id: 9, name: "Отшельник" },
  { id: 10, name: "Колесо Фортуны" },
  { id: 11, name: "Правосудие" },
  { id: 12, name: "Повешенный" },
  { id: 13, name: "Смерть" },
  { id: 14, name: "Умеренность" },
  { id: 15, name: "Дьявол" },
  { id: 16, name: "Башня" },
  { id: 17, name: "Звезда" },
  { id: 18, name: "Луна" },
  { id: 19, name: "Солнце" },
  { id: 20, name: "Суд" },
  { id: 21, name: "Мир" },
  { id: 22, name: "Туз Жезлов" },
{ id: 23, name: "Двойка Жезлов" },
{ id: 24, name: "Тройка Жезлов" },
{ id: 25, name: "Четвёрка Жезлов" },
{ id: 26, name: "Пятёрка Жезлов" },
{ id: 27, name: "Шестёрка Жезлов" },
{ id: 28, name: "Семёрка Жезлов" },
{ id: 29, name: "Восьмёрка Жезлов" },
{ id: 30, name: "Девятка Жезлов" },
{ id: 31, name: "Десятка Жезлов" },
{ id: 32, name: "Паж Жезлов" },
{ id: 33, name: "Рыцарь Жезлов" },
{ id: 34, name: "Королева Жезлов" },
{ id: 35, name: "Король Жезлов" },
{ id: 36, name: "Туз Кубков" },
{ id: 37, name: "Двойка Кубков" },
{ id: 38, name: "Тройка Кубков" },
{ id: 39, name: "Четвёрка Кубков" },
{ id: 40, name: "Пятёрка Кубков" },
{ id: 41, name: "Шестёрка Кубков" },
{ id: 42, name: "Семёрка Кубков" },
{ id: 43, name: "Восьмёрка Кубков" },
{ id: 44, name: "Девятка Кубков" },
{ id: 45, name: "Десятка Кубков" },
{ id: 46, name: "Паж Кубков" },
{ id: 47, name: "Рыцарь Кубков" },
{ id: 48, name: "Королева Кубков" },
{ id: 49, name: "Король Кубков" },
{ id: 50, name: "Туз Мечей" },
{ id: 51, name: "Двойка Мечей" },
{ id: 52, name: "Тройка Мечей" },
{ id: 53, name: "Четвёрка Мечей" },
{ id: 54, name: "Пятёрка Мечей" },
{ id: 55, name: "Шестёрка Мечей" },
{ id: 56, name: "Семёрка Мечей" },
{ id: 57, name: "Восьмёрка Мечей" },
{ id: 58, name: "Девятка Мечей" },
{ id: 59, name: "Десятка Мечей" },
{ id: 60, name: "Паж Мечей" },
{ id: 61, name: "Рыцарь Мечей" },
{ id: 62, name: "Королева Мечей" },
{ id: 63, name: "Король Мечей" },
{ id: 64, name: "Туз Пентаклей" },
{ id: 65, name: "Двойка Пентаклей" },
{ id: 66, name: "Тройка Пентаклей" },
{ id: 67, name: "Четвёрка Пентаклей" },
{ id: 68, name: "Пятёрка Пентаклей" },
{ id: 69, name: "Шестёрка Пентаклей" },
{ id: 70, name: "Семёрка Пентаклей" },
{ id: 71, name: "Восьмёрка Пентаклей" },
{ id: 72, name: "Девятка Пентаклей" },
{ id: 73, name: "Десятка Пентаклей" },
{ id: 74, name: "Паж Пентаклей" },
{ id: 75, name: "Рыцарь Пентаклей" },
{ id: 76, name: "Королева Пентаклей" },
{ id: 77, name: "Король Пентаклей" }



];
function createFan(cards, container, invert = false) {
  const total = cards.length;
  const spread = 520;
  const curve = 60;

  cards.forEach((card, i) => {
    const offset = i - (total - 1) / 2;

    const x = offset * (spread / (total - 1));
    const y = Math.abs(offset) * curve / total;
    const r = offset * 6 * (invert ? -1 : 1);

    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${invert ? -y : y}px`);
    card.style.setProperty('--r', `${r}deg`);

    card.style.transform = `
      translateX(${x}px)
      translateY(${invert ? -y : y}px)
      rotate(${r}deg)
    `;

    container.appendChild(card);
  });
}



function createCard(cardData) {
  const card = document.createElement('div');
  card.classList.add('card');

  card.dataset.name = cardData.name;
  card.dataset.description = cardData.description || "Описание недоступно.";

  card.innerHTML = `
  <div class="card__face"></div>
  <div class ="card__label">${cardData.name}</div>
  `;

  card.addEventListener('click', e => {
    e.stopPropagation();
    selectCard(card);
  });
  return card;
}


document.addEventListener('DOMContentLoaded', () => {
  const topFan = document.getElementsByClassName('fan--top')[0];
  const bottomFan = document.getElementsByClassName('fan--bottom')[0] ;

  // верхний ряд
  tarotCards.slice(0, 39).forEach(cardData => {
    const card = createCard(cardData);
    topFan.appendChild(card);
  });

  // нижний ряд
  tarotCards.slice(39, 78).forEach(cardData => {
    const card = createCard(cardData);
    bottomFan.appendChild(card);
  });

  createFan(topFan, -6);
  createFan(bottomFan, 6);
});


const overlay = document.getElementById('overlay');
const modal = document.getElementById('cardModal');
const title = document.getElementById('cardTitle');
const text = document.getElementById('cardText');

function selectCard(card) {
  document.querySelectorAll('.card')
    .forEach(c => c.classList.remove('selected'));

  card.classList.add('selected');

  title.textContent = card.dataset.name;
  text.textContent = card.dataset.description;

  overlay.classList.add('active');
  modal.classList.add('active');
}



overlay.addEventListener('click', () => {
  overlay.classList.remove('active');
  modal.classList.remove('active');

  document.querySelector('.card.selected')
    ?.classList.remove('selected');
});

  
/* const deck = document.getElementById("tarotDeck");
let selectedCard = null;

tarotCards.forEach(card => {
  const cardEl = document.createElement("div");
  cardEl.classList.add("tarot__card");

  cardEl.innerHTML = `
    <div class="tarot__card-inner">
      <div class="tarot__card-front">???</div>
      <div class="tarot__card-back">${card.name}</div>
    </div>
  `;

  cardEl.addEventListener("click", () => {
    if(!selectedCard) {
      cardEl.classList.add("flipped");
      selectedCard = cardEl;

      document.querySelectorAll(".tarot__card").forEach(card => {
        if (card !== cardEl) {
          card.classList.add("dimmed");
        }
      });   
      return;
    }
  
  
  if (selectedCard === cardEl) {
    cardEl.classList.remove("flipped");
    selectedCard = null;
    

      document.querySelectorAll(".tarot__card").forEach(card => {
        card.classList.remove("dimmed");
      });
    return;
  }
    }
  );   

  deck.appendChild(cardEl);
}) ; */



