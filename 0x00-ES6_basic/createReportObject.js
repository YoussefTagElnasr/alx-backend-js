import createEmployeesObject from "./createEmployeesObject.js";

export default function createReportObject(employeesList){
    const report = {
        employeesList,
        getNumberOfDepartments : (Obj) => Object.keys(Obj).length,
    }
    return report
}

