export default class HolbertonCourse{
    
    constructor(name  , length , students){
        this.name = name;
        this.length = length;
        this.students = students;
    }

    set name(name){
        if(typeof name !== 'string'){
            throw new TypeError('name must be a string');
        } 
        this._name = name;
    }

     set length(length){
        if(typeof length !== 'number'){
            throw new TypeError('length must be a number');
        } 
        this._length = length;
    }

    set students(students){
        if(typeof students !== 'object'){
            throw new TypeError('students must be an array');
        } 
        this._students = students;
    }

    get name(){
        return this._name;
    }

    get length(){
        return this._length;
    }

    get students(){
        return this._students;
    }
}


const c1 = new HolbertonCourse("ES6", 1, ["Bob", "Jane"])
console.log(c1.name);
c1.name = "Python 101";
console.log(c1);

try {
    c1.name = 12;
} 
catch(err) {
    console.log(err);
}

try {
    const c2 = new HolbertonCourse("ES6", "1", ["Bob", "Jane"]);
}
catch(err) {
    console.log(err);
}