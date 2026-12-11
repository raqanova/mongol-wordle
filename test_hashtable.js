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
// dict.print();

console.assert(dict.size() === 5017, "dict.size() буруу");
console.assert(dict.capacity === 7919, "dcit.capacity буруу")

// console.log(dict.has("саран"));
// console.log(dict.has("модон"));
// console.log(dict.hashF("салхи"));

// ===== SuffixHashTable: сүүлийн 2 үсгээр hash =====
const {SuffixHashTable} = require('./hashtable');
const suffixTable = new SuffixHashTable(9);
for (const w of ANSWERS) suffixTable.set(w, true);
const suffixList = suffixTable.keysInBucket("салхи");
console.log("салхи → bucket", suffixTable.hashF("салхи"), "(" + suffixList.length + " үг)");

console.assert(suffixTable.size() === ANSWERS.length, "бүх нууц үг орсон байх ёстой");
console.assert(suffixList.includes("салхи"), "нууц үг өөрийн bucket-д байх ёстой");
console.assert(suffixTable.hashF("салхи") === suffixTable.hashF("тамхи"), "ижил төгсгөлтэй үгс нэг bucket-д");
console.assert(["горхи", "зовхи", "тамхи", "тархи"].every(w => suffixList.includes(w)), "-хи үгс бүгд нэг bucket-д");
console.assert(!suffixTable.has("талхи"), "талхи ижил bucket-д ч оруулаагүй тул has() false (бүтэн түлхүүрээр хайдаг)");
