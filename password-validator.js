const readline = require('readline-sync');
let passwordNeed;
let needUpperCase;
let needNumber;

// Prompt the user to enter the password.
do {
    password = readline.question("Enter the password. The password must use at least 1 uppercase letter, 1 number, and contain at least 8 characters: ");
    passwordNeed = false;
    needUpperCase = false;
    needNumber = false;

// Verify the password is at least 8 characters long.
    if (password.length < 8) {
        console.log("The password does not meet the requirements. Please enter a valid password.");
        passwordNeed = true;
    }

// Verify the password contains at least 1 uppercase letter.
    i = 0;
    while (i <= password.length && passwordNeed !== true) {
        if (password.charCodeAt(i) >= 65 && password.charCodeAt(i) <= 90);
            needUpperCase = false;
            break;
        if (i === password.length) {
            needUpperCase = true;
        }
        i++;
    }
    if (needUpperCase == true && passwordNeed !== true) {
        console.log("The password does not meet the requirements. Please enter a valid password.");
        passwordNeed = true;
    }

// Verify the password contains at least 1 number.
    j = 0;
    while (j <= password.length && passwordNeed !== true) {
        if (password.charCodeAt(j) >= 48 && password.charCodeAt(j) <= 57) {
            needNumber = false;
            break;
        }
        if (j === password.length) {
            needNumber = true;
        }
        j++;
    }
    if (needNumber == true && passwordNeed !== true) {
        console.log("The password does not meet the requirements. Please enter a valid password.");
        passwordNeed = true;
    }
}
while (passwordNeed == true);