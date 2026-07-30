const favmovie = "Avatar";

let guess = prompt("Guess my favorite movie");

while((guess !== favmovie) && (guess !== "Quit")) {
    guess = prompt("Guess my favorite movie");
}