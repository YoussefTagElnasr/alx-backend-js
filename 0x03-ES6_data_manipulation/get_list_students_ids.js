import getListStudents from "./get_list_students.js"

function getListStudentsIds(students){
    if(Array.isArray(students)){
        const ret = students.map((object) => object.id);
        return ret;
    } else {
        return [];
    }
}
