function createInt8TypedArray(length , position , value){
    
    if (position < 0 || position > length-1){
        throw new Error('Position outside range');
    }

    const view = new DataView(new ArrayBuffer(length));
    view.setUint8(position, value);
    return view;
}