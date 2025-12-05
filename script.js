//q1

let firstname = prompt('enter your first name');
let lastname = prompt('enter your last name');
let fullname = firstname + " " + lastname;
alert('welcome to our web ' + fullname + '!')

//q2 
let mobile = prompt('what is your favourite mobile phone brand');
let lenthofinput = mobile.length
document.write ('your fav moble is: ' + mobile + "<br>")
document.write ("lenth of input is: " + lenthofinput + "<br>")

//q3
let word = "Pakistani";
let index = word.indexOf("n");

document.write("The index of 'n' in the word 'Pakistani' is: " + index + "<br>");

//q4
let word2 = 'hello world';
let index2 = word2.lastIndexOf("l")
document.write("The index of 'l' in the word 'Hello world' is: " + index2 + "<br>");

//q5
let word3 = "Pakistani";
let character = word3.charAt(3);
document.write("Character at index 3 is: " + character);

//q6
let firstName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");
let fullName = firstName.concat(" ", lastName);
alert("Hello " + fullName + "!");

//q7
let city = "Hyderabad";
let newCity = city.replace("Hyder", "Islam");

document.write("Original word: " + city + "<br>");
document.write("After replacement: " + newCity);

//q8
var message = "Ali and Sami are best friends. They play cricket and football together.";

var newMessage = message.replace(/and/g, "&");

document.write("Original message: " + message + "<br><br>");
document.write("After replacement: " + newMessage);

//q9
let str = "472";
let num = Number(str);

document.write("Value: " + str + "<br>");
document.write("Type: " + typeof str + "<br><br>");

document.write("Value: " + num + "<br>");
document.write("Type: " + typeof num);

//q10

let userInput = prompt("Enter any text:");
let capitalText = userInput.toUpperCase();

document.write("Original input: " + userInput + "<br>");
document.write("Uppercase: " + capitalText);

//q11

let userInput2 = prompt("Enter any text:");

let firstLetter = userInput2.slice(0, 1).toUpperCase();
let remainingLetters = userInput2.slice(1).toLowerCase();

let titleCaseText = firstLetter + remainingLetters;

document.write("Original input: " + userInput2 + "<br>");
document.write("Title Case: " + titleCaseText);

//q12

var num0 = 35.36;

var stri = num0.toString();
var result = str.replace(".", "");

document.write("Original number: " + num0 + "<br>");
document.write("Result after removing dot: " + result);

//q13
let username = prompt("Enter your username:");

let isValid = true;

for (let i = 0; i < username.length; i++) {
    let charCode = username.charCodeAt(i);

    if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
        isValid = false;
        break;
    }
}

if (!isValid) {
    alert("Please enter a valid username. Special symbols (! , . @) are not allowed.");
} else {
    alert("Username accepted: " + username);
}


//q14
let A = ["cake", "apple pie", "cookie", "chips", "patties"];

let userInpu = prompt("Welcome to ABC Bakery! What do you want to order?");
let searchItem = userInpu.toLowerCase();

let inde = A.indexOf(searchItem);

if (inde !== -1) {
    alert(searchItem + " is available at index " + inde + " in our bakery.");
} else {
    alert("We are sorry. " + searchItem + " is not available in our bakery.");
}
//q16
var university = "University of Karachi";

var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}
//q17

let userInput9 = prompt("Enter any text:");

let lastChar = userInput[userInput9.length - 1];

document.write("User input: " + userInput9 + "<br>");
document.write("Last character: " + lastChar);

//q18
let text = "The quick brown fox jumps over the lazy dog";

let lowerText = text.toLowerCase();
let words = lowerText.split(" ");

let count = 0;

for (let i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}

document.write("Text: " + text + "<br>");
document.write("Number of occurrences of 'the': " + count);





