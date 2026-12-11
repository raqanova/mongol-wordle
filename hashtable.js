class HashTable {
    constructor(capacity=7919){
        this.capacity = capacity;
        this.table = new Array(capacity);
        for (let i = 0; i < this.capacity; i++){
            this.table[i] = [];
        }
        this.count = 0;
    }
    hashF(key){
        const P =31;
        let h = 0;
        for (let i = 0; i< key.length; i++){
            h = h*P + key.charCodeAt(i);
        }
        const index = h%this.capacity;
        return index;
    }
    set(key, value){
        const index = this.hashF(key);
        const bucket = this.table[index];
        for (let i = 0; i < bucket.length; i++){
            if (bucket[i].key === key){
                bucket[i].value = value;
                return;
            }
        }
        bucket.push({key: key, value: value});
        this.count++;
    }
    get(key){
        const index = this.hashF(key);
        const bucket = this.table[index];
        for (let i = 0; i < bucket.length; i++){
            if (bucket[i].key === key) return bucket[i].value;
        }
        return null;
    }
    has(key){
        const index = this.hashF(key);
        const bucket = this.table[index];
        for (let i = 0; i < bucket.length; i++){
            if (bucket[i].key === key) return true;
        }
        return false;
    }
    size(){return this.count;}
    keysInBucket(key){
        const index = this.hashF(key);
        const bucket = this.table[index];
        return bucket.map(e => e.key);
    }
    print(){
        for (let i = 0; i < this.capacity; i++){
            const bucket = this.table[i];
            if (bucket.length === 0) continue;
            const items = bucket.map(e => `${e.key}=${e.value}`).join(", ");
            console.log(`bucket ${i}: ${items}`);
        }
    }
};
class SuffixHashTable extends HashTable{
    hashF(key){
        return super.hashF(key.slice(3))
    }
};

if (typeof module !== "undefined") module.exports = {HashTable, SuffixHashTable};