import Currency from "./currency.js";

export default class Pricing {
    constructor(amount , Currency){
        this.amount = amount;
        this.Currency = Currency;
    }

    set amount(amount){
        this._amount = amount;
    }

    get amount(){
        return this._amount;
    }

    set Currency(Currency){
        this._Currency = Currency;
    }

    get Currency(){
        return this._Currency;
    }

    displayFullPrice(){
        return `${this._amount} ${this._Currency.name} ${this._Currency.code}`
    }
}

const p = new Pricing(100 , new Currency("EUR", "Euro"))
console.log(p);
console.log(p.amount * 2);
