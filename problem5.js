/** Problem 05 - ( PH Email Generator ) */
var student= { name: "jhanku" , roll: 1014 ,department: "cse" };
//write your code here
//  var userName = student.name;
//  var userRoll = student.roll;
//  var userDept = student.department;
//  var user = userName + userRoll + '.' + userDept ;
// console.log(user.concat("@ph.ac.bd"));
var email = student.name + student.roll + '.' + student.department + "@ph.ac.bd" ;
console.log(email);