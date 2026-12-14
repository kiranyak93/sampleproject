//class
/*class Student{


    display(){
        console.log("Hello Javascript");
    }
}
//creating object

let student=new Student();
//object access
student.display();
let student1=new Student();
student1.display();



class Employee{


    display(name,rollno){
        console.log(name);
        console.log(rollno);

    }
}
let employee=new Employee();
employee.display("anu",34);
let employee1=new Employee();
employee1.display("anu",34);




//sample constructor
class Student{

    constructor(){
      console.log("object created");

    }
}
let student=new Student();
let student1=new Student();




class Employee{

    //parameterized constructor
    constructor(name,salary){
        this.name=name;
        this.salary=salary;

    }
    //non parameterized constructor
    display(){
        console.log("name"+this.name);
        console.log("salary"+this.salary);

    }
}
let employee=new Employee("sonu",10000);
let employee1=new Employee("meenu",20000);
employee.display();
employee1.display();
*/

//
class Login{

    login(username,password){
        console.log("username:"+username+ "password:"+password);
    }
}
let login1=new Login();
//method calling
login1.login("meenu","admin123")
let login2=new Login();
login2.login("laxi","Admin1234")


