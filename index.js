class HashMap {
  constructor() {
    this.loadfactor = 0.75;
    this.capacity = 16;
    this.hashmap = [];
  }
  hash(key, cap = this.capacity) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }
    hashCode = hashCode % cap;
    return hashCode;
  }
  set(key, value, arr = this.hashmap, cap = this.capacity) {
    let hashCode = this.hash(key, cap);
    let keyValue = [key, value];
    let found = false;
    if (arr[hashCode] == undefined) {
      arr[hashCode] = [keyValue];
    } else if (arr[hashCode] != undefined) {
      for (let i = 0; i < arr[hashCode].length; i++) {
        if (arr[hashCode][i][0] == key) {
          arr[hashCode][i] = keyValue;
          found = true;
        }
      }
      if (found == false) {
        arr[hashCode].push(keyValue);
      }
      found = false;
    }
    this.increaseCap();
  }
  get(key) {
    let hashCode = this.hash(key, this.capacity);
    if (this.hashmap[hashCode] == undefined) {
      return null;
    }
    let bucket = this.hashmap[hashCode];
    if (bucket.length == 1) {
      return bucket[0];
    } else {
      for (let i = 0; i < bucket.length; i++) {
        if (bucket[i][0] == key) {
          return bucket[i];
        }
      }
      return null;
    }
  }
  has(key) {
    let item = this.get(key);
    if (item) {
      return true;
    } else {
      return false;
    }
  }
  remove(key) {
    let hashCode = this.hash(key, this.capacity);
    let removed = false;
    if (this.hashmap[hashCode] == undefined) {
      return false;
    }

    for (let i = 0; i < this.hashmap[hashCode].length; i++) {
      if (this.hashmap[hashCode][i][0] == key) {
        this.hashmap[hashCode].pop(this.hashmap[i]);
        removed = true;
        return removed;
      }
    }
    return removed;
  }
  length() {
    let count = 0;
    for (let i = 0; i < this.hashmap.length; i++) {
      if (this.hashmap[i] == undefined) {
        continue;
      }
      for (let j = 0; j < this.hashmap[i].length; j++) {
        count++;
      }
    }
    return count;
  }
  clear() {
    this.hashmap = [];
  }
  keys() {
    let arr = [];
    for (let i = 0; i < this.hashmap.length; i++) {
      if (this.hashmap[i] == undefined) {
        continue;
      }
      for (let j = 0; j < this.hashmap[i].length; j++) {
        arr.push(this.hashmap[i][j][0]);
      }
    }
    return arr;
  }
  values() {
    let arr = [];
    for (let i = 0; i < this.hashmap.length; i++) {
      if (this.hashmap[i] == undefined) {
        continue;
      }
      for (let j = 0; j < this.hashmap[i].length; j++) {
        arr.push(this.hashmap[i][j][1]);
      }
    }
    return arr;
  }
  entries() {
    let arr = [];
    for (let i = 0; i < this.hashmap.length; i++) {
      if (this.hashmap[i] == undefined) {
        continue;
      }
      for (let j = 0; j < this.hashmap[i].length; j++) {
        arr.push(this.hashmap[i][j]);
      }
    }
    return arr;
  }
  increaseCap() {
    let maxLoad = this.capacity * this.loadfactor;
    let mapLength = this.length();

    if (mapLength > maxLoad) {
      this.reHash();
    }
  }
  reHash() {
    let oldArr = this.entries();

    let newArr = [];
    this.capacity = this.capacity * 2;
    for (let i = 0; i < oldArr.length; i++) {
      let key = oldArr[i][0];
      let value = oldArr[i][1];

      this.set(key, value, newArr, this.capacity);
    }
    this.hashmap = newArr;
  }
}

const test = new HashMap(); // or HashMap() if using a factory

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");
test.set("bear", "coal");

console.log(test.hashmap);
