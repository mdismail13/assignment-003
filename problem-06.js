/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var incrementalSalary = startingSalary;

for (var experienceYear = 1 ; experienceYear <= experience; experienceYear++) {
    incrementalSalary = incrementalSalary + incrementalSalary * 5 / 100;
}
console.log(incrementalSalary.toFixed(2));