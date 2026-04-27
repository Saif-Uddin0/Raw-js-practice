const input = process.argv;

const name = 'John';
const age = 18;

if(age<=18){
    console.log("Minor :",age);
    
}
else if(age=>18){
    console.log("Adult :",age);
}
else{
    console.error("something is incorrect");
    
}