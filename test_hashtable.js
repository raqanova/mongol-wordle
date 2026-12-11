const {HashTable} = require('./hashtable');
const {words, ANSWERS} = require('./words');

const answerTable = new HashTable(9);
for (const w of ANSWERS) answerTable.set(w, true);
const list = answerTable.keysInBucket("салхи");
// answerTable.print();
// console.log(answerTable.hashF("салхи"), list);
// console.assert(list.includes("салхи"), "нууц үг өөрийн bucket-д байх ёстой");
// console.assert(list.length === 13, "салхи-ийн bucket 13 үгтэй");

function updateColors(table, guess, result){
    for (let i = 0; i < 5; i++){
        const old = table.get(guess[i]);
        if (old === "correct") continue;
        if (old === "present" && result[i] === "absent") continue;
        table.set(guess[i], result[i]);
    }
}
const keyColors = new HashTable(37);
updateColors(keyColors, "хавар", ["present","correct","absent","absent","absent"]);
// keyColors.print();
// console.log(keyColors.size(), keyColors.get("а"));

const dict = new HashTable();
for (const w of words) dict.set(w, true);
// console.log(dict.size());
dict.print();

console.assert(dict.size() === 5017, "dict.size() буруу");
console.assert(dict.capacity === 7919, "dcit.capacity буруу")

// console.log(dict.has("саран"));
// console.log(dict.has("модон"));
// console.log(dict.hashF("салхи"));