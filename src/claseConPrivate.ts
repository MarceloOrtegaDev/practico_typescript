class car {
    
    constructor(private make: string) {
        this.make = make
    }

    
    get getMake(): string {
        return `${this.make}`;
    }

    drive (): void {
        console.log(`Driving a ${this.getMake}`);
    }

}

const myCar = new car("Toyota");

myCar.drive();