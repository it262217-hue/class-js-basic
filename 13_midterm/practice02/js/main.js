// 13_中間総合演習（後半）

// ==================================================
// 【課題6】今日のランチ抽選（単元6：Mathオブジェクト）
// ==================================================
const lunchResult = document.getElementById('lunch-result');
const lunchBtn = document.getElementById('lunch-btn');

const lunchMenus = ['カレーライス', '醤油ラーメン', 'ハンバーグ定食', 'サーモン丼', 'パスタ'];

lunchBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * lunchMenus.length);
    lunchResult.textContent = lunchMenus[randomIndex];
});

// ==================================================
// 【課題7】連続重複なしのテーマカラー切替（単元6：while文）
// ==================================================
const themeBox = document.getElementById('theme-box');
const themeName = document.getElementById('theme-name');
const themeBtn = document.getElementById('theme-btn');

const themeClasses = ['theme-blue', 'theme-green', 'theme-pink', 'theme-dark'];
const themeLabels = ['オーシャンブルー', 'フォレストグリーン', 'サクラピンク', 'ナイトダーク'];

let lastThemeIndex = -1;

themeBtn.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * themeClasses.length);

    while (newIndex === lastThemeIndex) {
        newIndex = Math.floor(Math.random() * themeClasses.length);
    }
    themeBox.classList.remove('theme-blue', 'theme-green', 'theme-pink', 'theme-dark');
    themeBox.classList.add(themeClasses[newIndex]);
    themeName.textContent = `現在のテーマ:${themeLabels[newIndex]}`;
    lastThemeIndex = newIndex;
});

// ==================================================
// 【課題8】二度と当たらない景品ガチャ（単元6：splice）
// ==================================================
const gachaResult = document.getElementById('gacha-result');
const gachaRemaining = document.getElementById('gacha-remaining');
const gachaBtn = document.getElementById('gacha-btn');

const prizes = [
    '特賞：ワイヤレスヘッドホン',
    '1等：ギフト券 3,000円分',
    '2等：オリジナルマグカップ',
    '3等：ロゴステッカー'
];

gachaBtn.addEventListener('click', () => {
    if (prizes.length > 0) {
        const randomIndex = Math.floor(Math.random() * prizes.length);
        const picked = prizes.splice(randomIndex, 1)[0];

        gachaResult.textContent = picked;

        if (prizes.length > 0) {
            gachaRemaining.textContent = `残りの景品:${prizes.length}個`;
        } else {
            gachaRemaining.textContent = 'すべての景品が終了しました';
            gachaBtn.setAttribute('disabled', 'true');
        }
    }
});

// ==================================================
// 【課題9】セール割引シミュレーター（単元7：引数とreturn）
// ==================================================
const discountResult = document.getElementById('discount-result');
const itemABtn = document.getElementById('item-a-btn');
const itemBBtn = document.getElementById('item-b-btn');

const calcDiscountPrice = (price, rate) => {
    return Math.floor(price * (100 - rate) / 100);
};

itemABtn.addEventListener('click', () => {
    const lastPrice = calcDiscountPrice(10000, 20);
    discountResult.textContent = `割引後価格：${lastPrice}円`;
});

itemABtn.addEventListener('click', () => {
    const lastPrice = calcDiscountPrice(15000, 30);
    discountResult.textContent = `割引後価格：${lastPrice}円`;
});

// ==================================================
// 【課題10】映画チケット料金シミュレーター（単元7：総合）
// ==================================================
const ticketTypeBtns = document.querySelectorAll('.ticket-type-btn');
const lateShowBtn = document.getElementById('late-show-btn');
const ticketMinus = document.getElementById('ticket-minus');
const ticketPlus = document.getElementById('ticket-plus');
const ticketCountEl = document.getElementById('ticket-count');
const ticketTotalEl = document.getElementById('ticket-total');

const ticketPrices = [1800, 1500, 1000];
let ticketIndex = 0;
let ticketCount = 1;
let isLateShow = false;
