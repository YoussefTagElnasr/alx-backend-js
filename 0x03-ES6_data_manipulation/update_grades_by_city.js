import getListStudents from "./get_list_students.js";

function updateStudentGradeByCity(students , city , newGrades){
    const filteredStudentsByCity = students.filter((student) => student.location === city);
    
    const newStudentsWithFixedGrades = filteredStudentsByCity.map((student) => {
        newGrades.map((grade) => {
            if(grade.studentId == student.id){
                student.grade = grade.grade;
            } 
        })
        if(!student.hasOwnProperty("grade")){
            student.grade = "N/A"
        }

        return student;
    })

    return newStudentsWithFixedGrades;
}

console.log(updateStudentGradeByCity(getListStudents(), "San Francisco", [{ studentId: 5, grade: 97 }, { studentId: 1, grade: 86 }]));
console.log(updateStudentGradeByCity(getListStudents(), "San Francisco", [{ studentId: 5, grade: 97 }]));