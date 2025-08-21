class car {
    make: string = "Toyota";
    
    drive(): void {
        console.log(`Driving a ${this.make}`);
    }
}

const myCar = new car();

myCar.drive();