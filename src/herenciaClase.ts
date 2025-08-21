class car {
    constructor (protected make:string, protected batteryLife:number) {
        this.make = make
        this.batteryLife = batteryLife
    }

    charge ():void {
        console.log(`${this.make} se está cargando al ${this.batteryLife}%`);
    }
}

class ElectricCar extends car{
    constructor (make:string, batteryLife:number) {
        super(make, batteryLife)
    }
}

const autoElectrico = new ElectricCar("Tesla", 44)

autoElectrico.charge()
