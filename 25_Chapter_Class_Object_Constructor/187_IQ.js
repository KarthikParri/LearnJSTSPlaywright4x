let a = 10;
class Car{
    b;
    constructor(){
        console.log('A:' + a);
        this.b = 10;
        console.log('B:' + this.b);
    }
}
let obj= new Car();
let obj2= new Car();