/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
console.log(area / 2);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 25000 ){
    console.log('Laptop')
}else if(money >= 10000){
    console.log('Cycle')
}else{
    console.log('Chocolate')
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for(var i = 1; i <=lastDay; i++){
    if(i%3 !==0){
    console.log(i ,'- rest')
}else{
    console.log(i, '- medicine')
}
}

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
var lower = fileName.toLowerCase();
var extension = lower.split('.').pop();
if (extension === "pdf" || extension === "docx" || fileName[0] === "#"){
    console.log("Store");
}else{
    console.log("Delete");
}

/** Problem 05 - ( PH Email Generator ) */
var student= { name: "jhanku" , roll: 1014 ,department: "cse" };
//write your code here
var email = student.name + student.roll + '.' + student.department + "@ph.ac.bd" ;
console.log(email);

/** Problem 06 : (Current Salary ) */
var experience = 3;
var startingSalary = 15000;
//write your code here
var finalSalary = startingSalary *(1.05 ** experience);
console.log(finalSalary.toFixed(2));

