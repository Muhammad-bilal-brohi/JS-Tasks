
// Task 1

var arr = [5,10,10,5];
var sum =  0;
for(var i = 0;i < arr.length;i++){
    sum += arr[i]
   }
   document.write(sum)



// task 3) Login System


var userEnter = prompt("Enter User Name");
var userPass = prompt("Enter Password")



var user = "SMIT";
var pass = "SMIT123";
if(userEnter === user && userPass === pass){
    document.write("Login Successfull")
}
else{
    document.write("Invalid Credentials")
}


// Task 4) Shopping Discount Calculator

   var input = prompt("Enter Shopping Amount")
     if(input >= 5000){
        document.write(input * (20/100))
     }
     else if(input > 2000){
         document.write( input*(10/100))
     }
     else{
         document.write("No Discount")
    }