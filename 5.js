function One(){
    let a=100;
    let b=200;
    let c=a+b;
    console.log ("Addition is:",c)
}
One();

let two=(a,b)=>{
    var c=a+b;
    console.log(c);
}
two(10,20);
two(5,20);
two(10,11);
two();

let three =(a=null,b=null)=>{
    var c=a+b;
    console.log("The Addition is:",c);
}
three(10,20);
three(10,"10");
three();
three();