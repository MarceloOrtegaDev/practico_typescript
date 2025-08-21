const generica = <T>(loquesea: T): T => {
    return loquesea;
}

const resultado = generica<string>("Hice que devuelva un string");

console.log(resultado);
console.log(typeof resultado);