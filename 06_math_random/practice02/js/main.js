let dice = 0;

while (dice !== 6) {
    dice = Math.floor(Math.random() * 6) + 1;
    console.log(`出た目: ${dice}`);
}

console.log('6が出たので終了しました');

const drawUntilBtn = document.getElementById('draw-until-btn');
const drawLog = document.getElementById('draw-log');

const omikujiItems = ['大吉', '中吉', '小吉', '吉', '凶'];

drawUntilBtn.addEventListener('click', () => {
    let count = 0;
    let resultIndex = -1;
    let logHtml = '';

    while (resultIndex !== 0) {
        count++;
        resultIndex = Math.floor(Math.random() * omikujiItems.length);

        logHtml += `${count}回目：${omikujiItems[resultIndex]}<br>`;
    }

    logHtml += `<strong>見事、${count}回目で大吉が出ました。</strong>`;
    drawLog.innerHTML = logHtml;
});

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const quoteBtn = document.getElementById('quote-btn');

const quotes = [
    'シンプルであることは、複雑であることよりもむずかしい。',
    '失敗したことがない人間というのは、新しいことに挑戦したことがない人間だ。',
    '今日できることを明日に延ばすな。',
    '情熱を持て。さもなければ、どんな簡単な仕事もやり遂げられない。'
];

const authors = [
    'スティーブ・ジョブズ',
    'アルベルト・アインシュタイン',
    'ベンジャミン・フランクリン',
    'ラルフ・ウォルド・エマーソン'
];

let lastIndex = -1;

quoteBtn.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * quotes.length);

    while (newIndex === lastIndex) {
        newIndex = Math.floor(Math.random() * quotes.length);
    }

    quoteText.textContent = `“${quotes[newIndex]}”`;
    quoteAuthor.textContent = `- ${authors[newIndex]}`;

    lastIndex = newIndex;
});

const presenterResult = document.getElementById('presenter-result');
const remainingCount = document.getElementById('remaining-count');
const presenterBtn = document.getElementById('presenter-btn');

const members = ['佐藤さん', '鈴木さん', '高橋さん', '田中さん'];

remainingCount.textContent = `残りの候補：${members.length}人`;

presenterBtn.addEventListener('click', () => {
    if (members.length > 0) {
        const randomIndex = Math.floor(Math.random() * members.length);

        const selected = members.splice(randomIndex, 1)[0];

        presenterResult.textContent = selected;

        if (members.length > 0) {
            remainingCount.textContent = `残りの候補：${members.length}人`;
        } else {
            remainingCount.textContent = '全員の発表順が決まりました。お疲れ様でした。';
            presenterBtn.setAttribute('disabled', 'true');
        }
    }
});
