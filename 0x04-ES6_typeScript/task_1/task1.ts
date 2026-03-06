interface Teacher {
    readonly firstName : string;
    readonly lastName : string;
    fullTimeEmployee : boolean;
    yearsOfExperience? : number;
    location : string;
}

interface Director extends Teacher {
    numberOfReports : number;
}


function printTeacher(firstName: string , lastName: string ): string {
    const retString = firstName.charAt(0) + "." + lastName;
    return retString;
}


interface PrintTeacherFunction {
    (firstName: string , lastName: string ): string;
}


interface Student {
  firstName: string;
  lastName: string;
  workOnHomework(): string;
  displayName(): string;
}


class StudentClass implements Student {
    firstName:string;
    lastName:string;

    constructor(firstName : string  , lastName: string){
        this.firstName = firstName;
        this.lastName = lastName;
    }

    workOnHomework(){
        return "Currently working";
    }

    displayName(){
        return this.firstName;
    }
}


interface DirectorInterface {
    workFromHome() : string;
    getCoffeeBreak() : string;
    workDirectorTasks() : string;
}


interface TeacherInterface {
    workFromHome() : string;
    getCoffeeBreak() : string;
    workTeacherTasks() : string;
}


class Director implements DirectorInterface {
    workFromHome(){
        return "working from home";
    }

    getCoffeeBreak(){
        return "getting a coffee break";
    }

    workDirectorTasks(){
        return "getting to director tasks";
    }
}


class Teacher implements TeacherInterface {
    workFromHome(){
        return "cannot work from home";
    }

    getCoffeeBreak(){
        return "cannot have a break";
    }

    workTeacherTasks(){
        return "getting to work";
    }
}

function createEmployee(salary : number) : Object{
    if (salary < 500){
        return new Teacher;
    } else {
        return new Director;
    }
}

console.log(createEmployee(200));
console.log(createEmployee(1000));
console.log(createEmployee('$500'));