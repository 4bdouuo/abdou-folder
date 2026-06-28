function play(player){

    let choices =
    ["rock","paper","scissors"];



    let random =
    Math.floor(Math.random() * 3);



    let computer =
    choices[random];



    document.getElementById
    ("player-choice").innerHTML =
    player;



    document.getElementById
    ("computer-choice").innerHTML =
    computer;



    let result = "";



    if(player === computer){

        result = "DRAW 🤝";

    }

    else if(

        player === "rock"
        && computer === "scissors"

        ||

        player === "paper"
        && computer === "rock"

        ||

        player === "scissors"
        && computer === "paper"

    ){

        result = "YOU WIN 🎉";

    }

    else{

        result =
        "COMPUTER WINS 😢";

    }



    document.getElementById
    ("result").innerHTML =
    result;

}