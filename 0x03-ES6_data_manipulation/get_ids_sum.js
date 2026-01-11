import getListStudents from "./get_list_students.js";

function getStudentsIdsSum(students){
    const ret = students.reduce((total,object) => total += object.id , 0);
    return ret;
}

const students = getListStudents();
const value = getStudentsIdsSum(students);
console.log(value);