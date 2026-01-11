export default function createIteratorObject(report){
    const employees = report.employeesList;
    function* getName(){
        for (const key of Object.values(employees)) {
            for (let name of key){
                yield name;
            }
        }
    }
    return getName();
}