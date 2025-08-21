interface Shape {
    area():number 
}

class circle implements Shape {
    constructor( public a: number, public b: number) {
        this.a = a;
        this.b = b;
    }
    area(): number {
        return Math.PI * this.a * this.b;
    }
}

const areaDeCirculo = new circle(5, 10);

areaDeCirculo.area()