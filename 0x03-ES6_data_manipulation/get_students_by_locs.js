import getListStudents from "./get_list_students.js";

function getListStudentsByLocs(students , city){
    const ret = students.filter(object => object.location === city);
    return ret;
}
