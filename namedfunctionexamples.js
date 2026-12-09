//Arrow functions

/*let greet=()=> {
    console.log("hello Javascript");
}
greet();


let addition=()=>{
    let a=10;
    if(a %2==0){
        console.log("Even");
    }
    else{
        console.log("odd");
    }
}
addition();

//call back function

function greet(name){
    console.log("kiranya");
}
function display(callback){
    callback("manu");
}
display(greet);


//parameters

function add(a,b){
    console.log(a+b);
}
add(2,3);
*/

//Default parameter function

function sub(name="trainer"){
    console.log("name");
}
sub("kiranya");

//Multiple parameters


function studentdetails(name,age,course){
    console.log(name);
    console.log(age);
    console.log(course);
}
studentdetails("kiru",25,"java");