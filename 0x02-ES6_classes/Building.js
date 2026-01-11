export default class Building{
    constructor(sqft){
        this.sqft = sqft;
        if(Building.prototype.evacuationWarningMessage === this.evacuationWarningMessage && this.constructor !== Building){
            throw new Error("Class extending Building must override evacuationWarningMessage")
        }
    }
    
    hallo(){
        return "hallo";
    }

    set sqft(sqft){
        this._sqft = sqft;
    }
    
    get sqft(){
        return this._sqft;
    }

    evacuationWarningMessage(){
        throw new Error("Class extending Building must override evacuationWarningMessage");
    }
}