/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var result = area / 2;
console.log(result);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 25000) {
    console.log("Laptop");
}
else if (money >= 10000) {
    console.log("Cycle");
}
else{
    console.log("Chocolate");
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
var day = 1;

while (day <= lastDay) {
    if (day % 3 === 0) {
        console.log(day + " - medicine");
    }
    else {
        console.log(day + " - rest");
    }
    day++;
}


/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

if(fileName[0] === "#") {
    console.log("Store");
}
else if(fileName[fileName.length -1] === "f" && fileName[fileName.length -2] === "d" && fileName[fileName.length -3] === "p" && fileName[fileName.length -4] === "." ) {
    console.log("Store");
}

else if(fileName[fileName.length -1] === "x" && fileName[fileName.length -2] === "c" && fileName[fileName.length -3] === "o" && fileName[fileName.length -4] === "d" && fileName[fileName.length -5] === ".") {
    console.log("Store");
}

else{
    console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var email = student["name"] + student["roll"] + "." + student["department"] + "@ph.ac.bd";

console.log(email);


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var incrementalSalary = startingSalary;

for (var experienceYear = 1 ; experienceYear <= experience; experienceYear++) {
    incrementalSalary = incrementalSalary + incrementalSalary * 5 / 100;
}
console.log(incrementalSalary.toFixed(2));