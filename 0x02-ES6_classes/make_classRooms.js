import ClassRoom from "./classroom.js";

export default function initializeRooms (){
    let ret = [];

    const classRoom1 = new ClassRoom(19);
    const classRoom2 = new ClassRoom(20);
    const classRoom3 = new ClassRoom(34);

    ret.push(classRoom1 , classRoom2 , classRoom3);

    return ret
}