
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Enter your name :" , (name)=>{
    rl.question("Enter your age :", (age)=>{


        if(name.trim() ===' ' || age <= 0 || age === "" ){
                console.log("Something went wrong");
                
        }
        else if(age >= 18){
            console.log("Hello" , name,
                "You are an Adult."
            );
        }
        else{
            console.log("Hello" , name,
                "You are an Minor."
            );
        }


    })
})


