const num = 4.6;

console.log(Math.floor(num));
console.log(Math.ceil(num));
console.log(Math.round(num));

console.log(Math.random() * 5);

const randomNum = Math.floor(Math.random() * 5);
console.log(randomNum);
// 0,1,2,3,4


const diceResult = document.getElementById("dice-result");
const rollDiceBtn = document.getElementById("roll-dice-btn");

rollDiceBtn.addEventListener("click", () => {
    const diceNumber = Math.floor(Math.random() * 6) + 1;
    diceResult.textContent = diceNumber;
})

//////////////////////////////////////////////
const omikujiResult = document.getElementById('omikuji-result');
const omikujiMessage = document.getElementById('omikuji-message');
const omikujiBtn = document.getElementById('omikuji-btn');

const omikujiList = ['大吉', '中吉', '小吉', '吉', '凶'];
const massages = ['最高の1日になります。新しいことに挑戦してみましょう。',
    '思いがけない嬉しい出来事があるかもしれません。',
    '焦らずマイペースに進むと良い結果につながります。',
    '普段通りの日常に小さな幸せが見つかりそうです。',
    '無理は禁物です。今日はゆっくり休んで体調を整えましょう。'
];

omikujiList.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * omikujiList.length);
    console.log(omikujiList[randomIndex]);

    omikujiResult.textContent = omikujiList[randomIndex];
    omikujiMessage.textContent = massages[randomIndex];
})

////////////////////////////////////////////////////////////////////

const cards = document.getElementById('card');
const drawCardBtn = document.getElementById('draw-card-btn');

drawCardBtn.addEventListener("click", () => {
    for (let i = 0; i < cards.length; i++) {
        cards[i].classList.remove('is-active');
    }

    const randomIndex = Math.floor(Math.random() * cards.length);

    cards[randomIndex].classList.add('is-acive');
})
