// question 01

var studentNames = [];



// question 02


var studentName = new Array();


// question 03


var stringsArray = ["Ali", "Karachi", "Saad"];



// question 04

var numbersArray = [10, 20, 30, 40];


// question 05

var booleanArray = [true, false, true, false];


// question 06

var mixedArray = ["Ali", 22, true, 3.5];

// question 07

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];
document.write("<h2> Qualifications </h2>");
document.write("1) "+qualifications[0]+"<br>");
document.write("2) "+qualifications[1]+"<br>");
document.write("3) "+qualifications[2]+"<br>");
document.write("4) "+qualifications[3]+"<br>");
document.write("5) "+qualifications[4]+"<br>");
document.write("6) "+qualifications[5]+"<br>");
document.write("7) "+qualifications[6]+"<br>");
document.write("8) "+qualifications[7]+"<br><br><br>");

//question 8
var studentNames = ["Ali", "Saad", "Hamza"];

var studentScores = [400, 450, 380];

var totalMarks = 500;

document.write("Score of "+studentNames[0]+" is "+studentScores[0]+". Percentage : "+(studentScores[0]/totalMarks) *100 +"% <br>");
document.write("Score of "+studentNames[1]+" is "+studentScores[1]+". Percentage : "+(studentScores[1]/totalMarks) *100 +"% <br>");
document.write("Score of "+studentNames[2]+" is "+studentScores[2]+". Percentage : "+(studentScores[2]/totalMarks) *100+"%" );


//question 9

var colors = ["Red", "Blue", "Green"];

document.write("<h2>Original Colors:</h2>");
document.write(colors + "<br><br>");


// a) Add color to the beginning

var addBegin = prompt("Which color do you want to add at the beginning?");
colors.unshift(addBegin);

document.write("<h3>After adding color to the beginning:</h3> <br> <br>");
document.write(colors + "<br><br>");

// b) Add color to the end

var addEnd = prompt("Which color do you want to add at the end?");
colors.push(addEnd);

document.write("<h3>After adding color to the end:</h3> <br>");
document.write(colors + "<br><br>");

// c) Add two more colors at the beginning
colors.unshift("Black", "White");

document.write("<h3>After adding two more colors at the beginning:</h3> <br>");
document.write(colors + "<br><br>");

// d) Delete the first color

colors.shift();

document.write("<h3>After deleting the first color:</h3> <br>");
document.write(colors + "<br><br>");

// e) Delete the last color
colors.pop();

document.write("<h3>After deleting the last color:</h3> <br>");
document.write(colors + "<br><br>");


// f) Add color at user-defined index
var index = +prompt("At which index do you want to add a color?");
var color = prompt("Enter the color name:");

colors.splice(index, 0, color);

document.write("<h3>After adding color at index </h3> " + index + ": <br><br>");
document.write(colors + "<br><br>");


// g) Delete user-defined number of colors from a specific index
var indexDelete = +prompt("At which index do you want to delete color(s)?");
var numDelete = +prompt("How many colors do you want to delete?");

colors.splice(indexDelete, numDelete);

document.write("<h3>After deleting " + numDelete + " color(s) from index  </h3>" + indexDelete + ": <br><br>");
document.write(colors + "<br><br><br><br>");


// question 10

var studentScores=[200,180,250,140,110,100];
document.write(" <h3>Scores in Array    </h3>"+studentScores+"<br><br>")
studentScores.sort();
document.write("<h3>Students Scores in ascending order . </h3>"+"<br>")
document.write(studentScores+"<br><br>")


//question 11


var cities = ["Karachi","Lahore","Islamabad","Faisalabad","Rawalpindi"];
document.write("<h3>Cities List  </h3>  <br>"+  cities    +"<br><br>")

var selectedCities=cities.slice(1,4)

document.write("<h3>Selected Cities list  </h3> <br>"+  selectedCities   +"<br><br>")


// question 12

var arr=["This","is","my","cat"];
document.write("<h3>Array:</h3>  <br>"+ arr+"<br><br>" );

var stArray= arr.join(" ")

document.write("<h3>String:</h3>  <br>"+stArray );


// question 13


var devices = [];

devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

document.write(" <h3>Devices  : </h3>" + devices + "<br><br>");

document.write ("<h3>Output (FIFO) </h3><br>" )
document.write("Out: <br> " + devices.shift() + "<br>");
document.write("Out: <br> " + devices.shift() + "<br>");
document.write("Out: <br>" + devices.shift() + "<br>");
document.write("Out: <br>" + devices.shift() + "<br>");

// question 14

var device = [];

device.push("keyboard");
device.push("mouse");
device.push("printer");
device.push("monitor");

document.write(" <h3>Devices: </h3>" + device + "<br><br>");

document.write (" <h3>Output (LIFO) </h3> <br>" )
document.write("Out: <br> " + device.pop() + "<br>");
document.write("Out: <br> " + device.pop() + "<br>");
document.write("Out: <br>" + device.pop() + "<br>");
document.write("Out: <br>" + device.pop() + "<br><br><br><br>");


// question 15

var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write(" <h3>Dropdown Menu :</h3>"+"<br>");

document.write("<select>");

document.write("<option>" + phones[0] + "</option>");
document.write("<option>" + phones[1] + "</option>");
document.write("<option>" + phones[2] + "</option>");
document.write("<option>" + phones[3] + "</option>");
document.write("<option>" + phones[4] + "</option>");
document.write("<option>" + phones[5] + "</option>");

document.write("</select>");






