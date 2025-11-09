
const min =1, max = 10, maxTries =7;
const secret = Math.floor(Math.random()*(max - min + 1)) +min;
let tries = 0;
let guessed =false;

// repeat until correct or attempts exhausted
while (maxTries > tries && !guessed) {
    const input = prompt('Guess the nuber between ${min} and ${max}:');
    if(input === null) break;
    const guess = Number(input);

    // if guess is not a number or out of range-- show error and continue
    if(Number.isNaN(guess) || guess < min || guess > max) {
        alert('Please enter a valid number between ${min} and ${max}.');
        continue;
    }
    tries++;
    // if guess<secret -- print higher
    if(guess < secret) {
        alert ('too low! Try a higher number.');
    }else if(guess > secret) {
        alert ('too high! Try a lower number.');
    }
    else {
        guessed = true;
        alert('Congratulations! You guessed the number and you win!');
    }
}

if(!guessed) {
    alert('Sorry, you have used all your attempts. The secret number was ${secret}.');
}