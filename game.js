const dict = new HashTable();
for (const w of words) dict.set(w, true);
const answerTable = new SuffixHashTable(9);
for (const w of ANSWERS) answerTable.set(w, true);
let answer = ANSWERS[Math.floor(Math.random()*ANSWERS.length)]
let guesses = [];
let results = [];
let current = "";
let maxTries = 6;
let hintUsed = false;
let hintWords = [];
const hintelem = document.getElementById('hintTitle');
const hintlist = document.getElementById('hintList');
const hintbtn = document.getElementById('hintBtn');
const HINT_COST = 2;
const newBtn = document.getElementById('newBtn');
const HIDDEN = 2;
let gameOver = false;
const ROWS = ["фцужэнгшүзкъ", "йыбөахролдпе", "ячёсмитьвющ"];
let keyColors = new HashTable(37);
const alphabet = "абвгдеёжзийклмноөпрстуүфхцчшщъыьэюя";

function render(){
    const board = document.getElementById('board');
    board.innerHTML = "";
    for(let r = 0; r < maxTries; r++){
        const row = document.createElement('div');
        row.classList.add('row');
        for (let c = 0; c < 5; c++){
            const cell = document.createElement('div');
            cell.classList.add('cell');

            if (r < guesses.length){
                cell.textContent = guesses[r][c]
                if (c < HIDDEN && !gameOver) cell.classList.add('hidden');
                else cell.classList.add(results[r][c]);
            } else if (r === guesses.length){
                cell.textContent = typeof current[c] !== "undefined" ? current[c] : "";
            } else {
                cell.textContent = "";
            }
            row.appendChild(cell);
        }
        board.appendChild(row);
    }
    // delgets deerh keyboardnii class-iig udirdah
    for (const letter of alphabet){
        const button = document.getElementById('key-'+ letter);
        button.className = 'key';
        const c = keyColors.get(letter);
        if (c !== null) button.classList.add(c);
    }
    //hintlist dotors ugsiin class-iig udirdah
    hintlist.innerHTML = "";
    for (const w of hintWords){
        const li = document.createElement('li');
        li.textContent = w;
        if (guesses.includes(w)){
            if (w === answer) li.classList.add('found');
            else li.classList.add('crossed');
        } 
        hintlist.appendChild(li);
    }
    hintbtn.disabled = hintUsed || gameOver || guesses.length + HINT_COST >= maxTries;
}
function showMsg(text){
    const msg = document.getElementById('msg');
    msg.textContent = text;
    return msg;
}
function computeColor(guess){
    const result = new Array(5);
    for (let i = 0; i < 5; i++){
        result[i] = "absent";
    }
    const left = new Array(5);
    for (let i = 0; i < 5; i++){
        left[i] = answer[i];
    }
    for (let i = 0; i < 5; i++){
        if (guess[i] === answer[i]){
            result[i] = "correct";
            left[i] = null; // ene usgiig ashiglasan gej temdeglene
        }
    }
    for (let i = 0; i < 5; i++){
        if (result[i] !== "correct" && left.includes(guess[i])){
            result[i] = "present";
            left[left.indexOf(guess[i])] = null;
        }
    }
    return result;
}
function handleKey(key){
    if (gameOver) return;
    if (alphabet.includes(key.toLowerCase())){
        if (current.length < 5){current += key.toLowerCase(); showMsg("");}  
    } else if (key === "Backspace") {
        if (current.length > 0){current = current.slice(0, -1); showMsg("");} 
    } else if (key === "Enter"){
        if (current.length < 5){ console.log('5 үсэгтэй үг оруулна уу!'); showMsg('5 үсэгтэй үг оруулна уу!'); return;}
        else if (!dict.has(current)){console.log('Ийм үг байхгүй'); showMsg('Ийм үг манай үгийн санд байхгүй байна!'); return;}
        const result = computeColor(current);
        guesses.push(current);
        results.push(result);
        for(let i = HIDDEN; i < 5; i++){ // gariin ungiig shinechlene
            const letter = current[i];
            const color = result[i];
            const old = keyColors.get(letter);
            if (old === "correct") continue;
            else if (old === "present" && color === "absent") continue;
            else keyColors.set(letter, color);
        }
        if (current === answer){ console.log('You won!'); showMsg('Баяр хүргэе! Та нууц үгийг зөв таалаа!'); gameOver = true;}
        else if (guesses.length === maxTries){ console.log(`You lost, the word was: ${answer}`); showMsg(`Харамсалтай байна! Нууц үг: ${answer}`); gameOver = true;}
        current = "";
    }
    render();
}
document.addEventListener("keydown", (event) => {
    handleKey(event.key);
});
function buildKeyboard(){
    const keyboard = document.getElementById('keyboard');
    for (const r of ROWS){
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('kb-row');
        if (ROWS.indexOf(r) === 2) rowDiv.appendChild(makeKey("Enter", "Enter")); // suuliin muriin ehend enter button oruulna
        for (let i = 0; i < r.length; i++){
            rowDiv.appendChild(makeKey(r[i], r[i])) // useg burt button
        }
        if (ROWS.indexOf(r) === 2) rowDiv.appendChild(makeKey("⌫", "Backspace")); // suuliin muriin tugsguld backspace button
        keyboard.appendChild(rowDiv);
    }
}
function makeKey(label, key){ // neg button uusgej butsaana
    const button = document.createElement('button');
    button.classList.add('key');
    button.textContent = label;
    button.id = 'key-' + key;
    button.addEventListener('click', () => {
        handleKey(key);
        button.blur(); // focus arilgah
    });
    return button;
}
function newGame(){
    answer = ANSWERS[Math.floor(Math.random()*ANSWERS.length)]
    guesses = [];
    results = [];
    hintWords = [];
    current = "";
    gameOver = false;
    hintUsed = false;
    maxTries = 6;
    hintelem.textContent = "";
    hintlist.innerHTML = "";
    hintbtn.disabled = false;
    keyColors = new HashTable(37);
    showMsg("");
    render();
}
function useHint(){
    if (gameOver || hintUsed) return;
    if (guesses.length + HINT_COST >= maxTries){showMsg("Сэжүүр авахад оролдлого хүрэлцэхгүй байгаа тул боломжгүй!"); return;}
    hintUsed = true;
    maxTries -= HINT_COST;
    hintWords = answerTable.keysInBucket(answer);
    hintWords.sort((a, b) => a.slice(3).localeCompare(b.slice(3))); // ижил төгсгөлтэй үгсийг хажуу хажууд нь
    console.log('Hint ашиглалаа!');
    hintelem.textContent = "Bucket #" + answerTable.hashF(answer) + " (" + hintWords.length + " үг)";
    hintbtn.disabled = true;
    render();
}
hintbtn.addEventListener("click", () => {
    useHint();
    hintbtn.blur(); // focus-iig avch hayna
});
newBtn.addEventListener("click", () => {
    newGame();
    newBtn.blur();
});
buildKeyboard();
newGame();