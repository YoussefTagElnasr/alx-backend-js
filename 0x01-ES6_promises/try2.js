import divideFunction from './try.js';

export default function guardrail(func){
    const ret = [];
    try {
        const result = func()
        ret.push(result)
    }catch(err) {
        ret.push(String(err))
    }finally {
        ret.push("Guardrail was processed")
    }
    return ret;
}