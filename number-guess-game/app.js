console.log("Hello");

let givenNumber = Math.floor((Math.random()*100)+1);

let count = 0;
let winnings=0;
let losses=0;
let previousInput = ""; // stores last input

function GuessSendText() {

    let userInputText = document.getElementById("txtSend").value.trim();

    // Check if input is an integer and between 0–100
    if (!/^\d+$/.test(userInputText)) {
        alert("Invalid input! Please enter an integer number between 0 and 100.");
        return;
    }

    let userNumber = parseInt(userInputText);

    if (userNumber < 0 || userNumber > 100) {
        alert("Invalid input! Please enter an integer number between 0 and 100.");
        return;
    }

    // Only increment count if input is different
    if ( userInputText !== previousInput) {
        count++;
        previousInput = userInputText; // update previous input
        document.getElementById("count").innerText = count;
    }

    if (userNumber === givenNumber) {
        winnings++;
        document.getElementById("printResult").innerText = "You Won the Game";
        document.getElementById("winning").innerText = winnings;
    } else if(userNumber > givenNumber) {
        losses++;
        document.getElementById("printResult").innerHTML = "You Lost the Game! <br>the number is greater";
        document.getElementById("losses").innerText = losses;
    }else{
        losses++;
        document.getElementById("printResult").innerHTML = "You Lost the Game! <br>the number is lower";
        document.getElementById("losses").innerText = losses;
    }
}

function restartGame() {
    givenNumber = Math.floor(Math.random() * 101); // Generate new number
    count = 0;
    winning = 0;
    losses = 0;
    previousInput = "";

    document.getElementById("txtSend").value = "";
    document.getElementById("count").innerText = "0";
    document.getElementById("winning").innerText = "0";
    document.getElementById("losses").innerText = "0";
    document.getElementById("printResult").innerText = "Start the Game";
}
