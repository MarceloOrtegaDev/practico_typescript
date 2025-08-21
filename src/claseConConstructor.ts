class car {
    constructor(public make: string) {
        this.make = make;
    }

    drive(): void {
        console.log(`Driving a ${this.make}`);
    }
}

const myCar = new car("Toyota");

myCar.drive();