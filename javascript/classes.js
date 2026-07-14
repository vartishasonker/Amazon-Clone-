/*class ToyataCar {
    constructor(brand){
    console.log("creating new objects");
    this.brand = brand;
    }
    start(){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }
};
let fortuner = new ToyataCar("vartisha");

let jaguar = new ToyataCar("richa");*/
class person{
    constructor(name){
        this.species = "homo sapiens";
        this.name = name;
    }
    eat(){
        console.log("eat");
    }
     sleep(){
        console.log("sleep");
    }
}
class engineer extends person{
    constructor(name){
        super(name);
        
    }
    work(){
        super.eat();
        console.log("solve problems");
    }
    
}
let vartobj=new engineer("vartisha");

