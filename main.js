class Player {
  constructor(id, name) {
    this.id = id;
    this.name = name;
    this.numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  }
}

let playerList = [];
let activePlayer = 0;
let cube1 = 0;
let cube2 = 0;
let cubesThrown = false;

window.startGame = () => {
  let playersCount = parseInt(document.getElementById("playerCount").value);

  if (!playersCount || playersCount < 2) {
    playersCount = 2;
  } else if (playersCount > 6) {
    playersCount = 6;
  }

  playerList = [];
  for (let i = 0; i < playersCount; i++) {
    playerList.push(new Player(i, `Игрок ${i + 1}`));
  }

  activePlayer = 0;
  cubesThrown = false;

  document.getElementById("setupScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");

  draw();
};

window.rollDice = () => {
  cube1 = Math.floor(Math.random() * 6) + 1;
  cube2 = Math.floor(Math.random() * 6) + 1;
  cubesThrown = true;
  draw();
};

window.chooseSeparate = () => {
  playerList[activePlayer].numbers = playerList[activePlayer].numbers.filter(
    (n) => n !== cube1 && n !== cube2,
  );
  nextTurn();
};

window.chooseSum = () => {
  let sum = cube1 + cube2;
  playerList[activePlayer].numbers = playerList[activePlayer].numbers.filter(
    (n) => n !== sum,
  );
  nextTurn();
};

window.skipTurn = () => {
  nextTurn();
};

const nextTurn = () => {
  if (playerList[activePlayer].numbers.length === 0) {
    alert(`Победа! ${playerList[activePlayer].name} закрыл все числа!`);
    document.getElementById("setupScreen").classList.remove("hidden");
    document.getElementById("gameScreen").classList.add("hidden");
    return;
  }

  activePlayer = (activePlayer + 1) % playerList.length;
  cubesThrown = false;
  draw();
};

const draw = () => {
  document.getElementById("turnInfo").innerHTML =
    `Ход: <span style="color: #4facfe">${playerList[activePlayer].name}</span>`;

  let btnRoll = document.getElementById("rollBtn");
  let choiceArea = document.getElementById("choiceArea");

  if (cubesThrown) {
    btnRoll.classList.add("hidden");
    choiceArea.classList.remove("hidden");
    document.getElementById("diceResult").innerText = `${cube1} и ${cube2}`;

    let btnSeparate = document.getElementById("sepBtn");
    let btnSum = document.getElementById("sumBtn");
    let myNumbers = playerList[activePlayer].numbers;

    let hasCube1 = myNumbers.includes(cube1);
    let hasCube2 = myNumbers.includes(cube2);

    if (cube1 === cube2) {
      if (hasCube1) {
        btnSeparate.innerText = `Убрать ${cube1}`;
        btnSeparate.disabled = false;
      } else {
        btnSeparate.innerText = `Убрать по отдельности`;
        btnSeparate.disabled = true;
      }
    } else {
      if (hasCube1 && hasCube2) {
        btnSeparate.innerText = `Убрать ${cube1} и ${cube2}`;
        btnSeparate.disabled = false;
      } else if (hasCube1) {
        btnSeparate.innerText = `Убрать ${cube1}`;
        btnSeparate.disabled = false;
      } else if (hasCube2) {
        btnSeparate.innerText = `Убрать ${cube2}`;
        btnSeparate.disabled = false;
      } else {
        btnSeparate.innerText = `Убрать по отдельности`;
        btnSeparate.disabled = true;
      }
    }

    let sum = cube1 + cube2;
    let canUseSum = myNumbers.includes(sum);
    btnSum.innerText = `Убрать сумму (${sum})`;
    btnSum.disabled = !canUseSum;
  } else {
    btnRoll.classList.remove("hidden");
    choiceArea.classList.add("hidden");
  }

  let playersDiv = document.getElementById("playersArea");
  playersDiv.innerHTML = "";

  playerList.forEach((player, index) => {
    let box = document.createElement("div");
    box.className = `player-board ${index === activePlayer ? "active" : "inactive"}`;

    let numsHTML = "";
    for (let i = 1; i <= 12; i++) {
      if (player.numbers.includes(i)) {
        numsHTML += `<span class="num-item">${i}</span>`;
      } else {
        numsHTML += `<span class="num-item crossed">${i}</span>`;
      }
    }

    box.innerHTML = `<h3>${player.name}</h3><div class="numbers">${numsHTML}</div>`;
    playersDiv.appendChild(box);
  });
};
