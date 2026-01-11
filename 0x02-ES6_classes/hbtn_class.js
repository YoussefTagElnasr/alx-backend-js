export default class  HolbertonClass {
  constructor(size, location) {
    this._size = size;
    this._location = location;
  }

  get size(){
    return this._size;
  }

  get locatoin(){
    return this._location;
  }

    [Symbol.toPrimitive](hint) {
        if (hint === 'number'){
            return this._size;
        }
        if (hint === 'string'){
            return this._location;
        }
        return this;
    }
}

const hc = new HolbertonClass(12, "Mezzanine")
console.log(Number(hc));
console.log(String(hc));

const s = '111';
console.log(String(s));