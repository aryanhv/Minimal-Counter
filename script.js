let array = [];
let mainCounter = document.querySelector(".mainCounter");
let sectionsCounter = document.querySelector(".sectionsCounter");
let sumCounter = document.querySelector(".sumCounter");
let x = 0;
function plus() {
  x += 1;
  mainCounter.textContent = x;
  console.log("plus clicked");
}
function minus() {
  x -= 1;
  mainCounter.textContent = x;
}
function add() {
  let inputText = document.querySelector(".inputText").value.trim();
  if (inputText === "") {
    alert("please enter the session name!");
    return;
  } else {
    document.querySelector(".inputText").value = "";
  }
  array.push(x);
  //--------------------------------
  let cardCountainer = document.querySelector(".cardCountainer");
  //---------------------------------
  const cards = document.createElement("div");
  cards.classList.add("savedCards");
  //---------------------------------
  const cardsCounter = document.createElement("p");
  cardsCounter.classList.add("savedCardsCounter");
  cardsCounter.textContent = x;
  //-------------------------------------
  const sectionName = document.createElement("p");
  sectionName.classList.add("savedCardsSectionName");
  sectionName.textContent = inputText;
  //----------------------------------------
  const trashcan = document.createElement("div");
  trashcan.classList.add("savedCardsTrashIcon");
  trashcan.innerHTML = ` <svg width="36" height="36" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M4.375 8.75002H7.29167M7.29167 8.75002H30.625M7.29167 8.75002L7.29167 29.1667C7.29167 29.9402 7.59896 30.6821 8.14594 31.2291C8.69292 31.7761 9.43479 32.0834 10.2083 32.0834H24.7917C25.5652 32.0834 26.3071 31.7761 26.8541 31.2291C27.401 30.6821 27.7083 29.9402 27.7083 29.1667V8.75002M11.6667 8.75002V5.83335C11.6667 5.05981 11.974 4.31794 12.5209 3.77096C13.0679 3.22398 13.8098 2.91669 14.5833 2.91669H20.4167C21.1902 2.91669 21.9321 3.22398 22.4791 3.77096C23.026 4.31794 23.3333 5.05981 23.3333 5.83335V8.75002" stroke="#1E1E1E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  //------------------------------------------
  trashcan.addEventListener("click", () => {
    const x = Number(cardsCounter.textContent);
    cards.remove();
    const index = array.indexOf(x);
    if (index !== -1) {
      array.splice(index, 1);
    }
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
      sum += array[i];
    }
    sumCounter.textContent = sum;
    sectionsCounter.textContent = array.length;
  });

  //-------------------------------------------
  cardCountainer.appendChild(cards);
  cards.appendChild(cardsCounter);
  cards.appendChild(sectionName);
  cards.appendChild(trashcan);
  //------------------------------------------
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    sum += array[i];
  }
  x = 0;
  mainCounter.textContent = x;
  sumCounter.textContent = sum;
  sectionsCounter.textContent = array.length;
  console.log(array);
}
function recet() {
  array = [];
  let sum = 0;
  x = 0;
  mainCounter.textContent = x;
  sumCounter.textContent = sum;
  sectionsCounter.textContent = array.length;
  const cardCountainer = document.querySelector(".cardCountainer");
  cardCountainer.innerHTML = "";
}
function playClickSound() {
  const sound = document.getElementById("clickSound");
  sound.currentTime = 0; // rewind to start
  sound.play();
}
