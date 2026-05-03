// Chapter 9-11

// 1. Write a program to take “city” name as input from user. If user enters “Karachi”, welcome the user like this:
// “Welcome to city of lights”

var a= prompt("Plz enter your favorite city name and the Names are : \n 1. Mirpurkhas. \n 2. Hyderabad. \n 3. Karachi. ")

if (a==1){
    document.write("Welcome to the city of Mangoes")
}
else if (a==2){
    document.write("Welcome to the city of Cool Winds")
}
else if (a==3){
    document.write("Welcome to the city of Lights")
}
else {
    document.write(" Plz enter the city number")
} 


// 2. Write a program to take “gender” as input from user. If the user is male, give the message: Good Morning Sir. If the
// user is female, give the message: Good Morning Ma’am.

// var input= prompt("Plz enter your gender number : \n 1. Male. \n 2. Woman. ")

// if (input==1){
//     document.write("Good Morning Sir")
// }
// else if (input==2){
//     document.write("Good Morning Ma'am")
// }
// else {
//     document.write(" Plz enter the gender number")
// }

// 3. Write a program to take input color of road traffic signal from the user & show the message according to this table:

// var input= prompt("Plz enter the color number of traffic signals : \n 1. Red. \n 2. Yellow. \n 3. Green. ")

// if (input==1){
//     document.write("Must Stop")
// }
// else if (input==2){
//     document.write("Ready to move")
// }
// else if (input==3){
//     document.write("Move now")
// }
// else {
//     document.write(" Plz enter the color number")
// }


// 5. Run this script, & check whether alert message would be
// displayed or not. Record the outputs.
// a. var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }User Input & Conditional Statement | JAVASCRIPT
// Page 2 of 4
// b. var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }
// c. var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// if (c === 13){
// alert("condition 2 is true");
// }
// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }
// d. var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }
// e. if (true){
// alert("True");
// }
// if (false){
// alert("False");
// }User Input & Conditional Statement | JAVASCRIPT
// Page 3 of 4
// f. if("car" < "cat"){
// alert("car is smaller than cat");
// }

// 6th program Assignment MARKS SHEET
// Write a program to take input the marks obtained in three
// subjects & total marks. Compute & show the resulting
// percentage on your page. Take percentage & compute 
// grade as per following table:

// var englishPaper = +prompt("Enter your marks obtained in English Paper")
// var mathsPaper = +prompt("Enter your marks obtained in Maths Paper")
// var urduPaper = +prompt("Enter your marks obtained in Urdu Paper")

// document.write("<h1> Marks Sheet </h1>")

// document.write("<h1>Subject - Total Marks - Obtained Marks - Percentage</h1>")

// document.write("<h1> 1.English.  -                   100      -" +                    englishPaper +      " - "      + englishPaper*100/100 + "%</h1>")

// document.write("<h1> 2.Mathematics.  -                   100      -" +                    mathsPaper +      " - "      + mathsPaper*100/100 + "%</h1>")

// document.write("<h1> 3.Urdu.  -                   100      -" +                    urduPaper +      " - "      + urduPaper*100/100 + "%</h1>")

// document.write("<br><h1>Total Marks : 300 </h1>")

// var obtained=(englishPaper+mathsPaper+urduPaper)
// document.write("<h1>Obtained Marks :" + obtained + "</h1>")

// var percentage=(obtained*100/300)
// document.write("<h1>Percentage :" + percentage + "</h1>")

// if (percentage >= 80){
//     document.write("<h1>Grade : A-1 <br/>Remarks : Excellent</h1>") 
// }
// else if (percentage >= 70){
//     document.write("<h1>Grade : A. <br/>Remarks : Good</h1>")
// }
// else if (percentage >= 60){
//     document.write("<h1>Grade : B. <br/>Remarks : You need to improve</h1>")
// }
// else if (percentage >= 50){
//     document.write("<h1>Grade : C. <br/>Remarks : Work hard</h1>")
// }
// else if (percentage < 50){
//     document.write("<h1>Fail. <br/>Remarks : Sorry</h1>")
// }


// 8. Write a program to check whether the given number is
// divisible by 3. Show the message to the user if the number
// is divisible by 3.

// var input= +prompt("Enter the number divisible by 3")

// if (input % 3 == 0){
//     document.write( input+ " is divisible by 3")
// }
// else {
//     document.write( input+ " is not divisible by 3")
// }


// 9. Write a program that checks whether the given input is an
// even number or an odd number.

// var input= +prompt("Enter the number for checking even or odd")

// if (input % 2 == 0){
//     document.write( input+ " is even number")
// }
// else {
//     document.write( input+ " is odd number")
// }


// 10. Write a program that takes temperature as input and
// shows a message based on following criteria
// a. T > 40 then “It is too hot outside.”
// b. T > 30 then “The Weather today is Normal.”
// c. T > 20 then “Today’s Weather is cool.”
// d. T > 10 then “OMG! Today’s weather is so Cool.”

// var temp= +prompt("Plz the the temperature")

// if (temp >= 40){
//     document.write("It is too hot outside.")
// }
// else if (temp >=30){
//     document.write("The Weather today is Normal.")
// }
// else if (temp >=20){
//     document.write("Today’s Weather is cool.")
// }
// else if (temp >= 10){
//     document.write("OMG! Today’s weather is so Cool.")
// }


//  11st program
// Write a program to create a calculator for +,-,*, / & % 
// using if statements. Take the following input:
// a. First number
// b. Second number
// c. Operation (+, -, *, /, %)
// Compute & show the calculated result to user.


// var userInput1 =+prompt("Enter user 1st number")
// var userInput2 =+prompt("Enter user 2nd Number")
// var operator = prompt("Plz select the Arithmetic Operator Number. 1. Addition. 2. Subtraction. 3. Multiplication.4. Division.")

// if(operator=="1"){
//     var res = userInput1+userInput2
//     document.write("</h1> Addition of " +userInput1+ " & "+ userInput2 + " = "+ res + "</h1>")
// }

// else if(operator==="2"){
//     var res = userInput1-userInput2
//     document.write("</h1> Subtraction of " +userInput1+ " & "+ userInput2 + " = "+ res + "</h1>")
// }

// else if(operator=="3"){
//     var res = userInput1*userInput2
//     document.write("</h1> Multiplication of " +userInput1+ " & "+ userInput2 + " = "+ res + "</h1>")
// }

// else if(operator=="4"){
//     var res = userInput1/userInput2
//     document.write("</h1> Division of " +userInput1+ " & "+ userInput2 + " = "+ res + "</h1>")
// }

// else{
//     document.write("Enter correct operator")
// }


// // Chapter 12-13

//  2nd program

// Write a JavaScript program that accept two integers and
// display the larger. Also show if the two integers are equal.

// var a = +prompt("Enter the 1st integer")
// var b = +prompt("Enter the 2nd integer")

//  if (!a || !b) {
//   document.write("Abay number to enter kar")
// }

// else if (a > b) {
//   document.write(" 1st integer is larger then 2nd and that is " + a)
// }

// else if (b > a) {
//   document.write("2nd number is larger then 1st and that is " + b)
// }
// else if (a == b) {
//   document.write("1st and 2nd both integers are equal")
// }



// 3rd Program

// 3. Write a program that takes input a number from user &
// state whether the number is positive, negative or zero.

// var input = prompt("Plz enter the number")

// if (input > 0){
//   document.write("It is a Positive number")
// }

// else if (input < 0){
//   document.write("It is a Negative number")
// }

// else{
//   document.write("The number is Zero")
// }

// 4th Program

// Write a program that takes a character (i.e. string of
// length 1) and returns true if it is a vowel, false otherwise

// var a = prompt("Plz enter the string charactor")

// if (a == 'a' || a=='e' || a=='i'|| a== 'o' || a== 'u')
//   document.write("it is a vowel")

// else {
//   document.write("it is not a vowel")
// }

// Write a program that
// a. Store correct password in a JS variable.
// b. Asks user to enter his/her password
// c. Validate the two passwords:
// i. Check if user has entered password. If not, then
// give message “ Please enter your password”
// ii. Check if both passwords are same. If they are
// same, show message “Correct! The password you
// entered matches the original password”. Show “Incorrect password” otherwise.


// var pWord= prompt("Plz enter the password")
// var retypPword= prompt("Plz retype your password")


// if (!pWord || !retypPword){
// document.write("Plz enter the possword")
// }

// else if  (pWord == retypPword){
//   document.write("Your possword is Correct!")
// }

// else if (pWord !== retypPword){
//   document.write("You are type incorrect possword.")
// }
