function setFromArray(arr){
    const s = new Set(arr);
    return s;
}

console.log(setFromArray([12, 32, 15, 78, 98, 15]));