import PromptSync from "prompt-sync";
const prompt = PromptSync();


const suma = (a:number, b:number): number => {
    return a + b;
}

console.log(suma(10,20));