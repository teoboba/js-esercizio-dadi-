function Gioco (tiri){

    let player1 = 0;
    let player2 = 0;

    for(let i = 0; i < tiri; i++){
let player1tiro = Math.floor(Math.random() * (6 - 1) + 1);
let player2tiro = Math.floor(Math.random() * (6 - 1) + 1);

player1 = player1 + player1tiro;
player2 = player2 + player2tiro;

    }
    
    if(player1 > player2){
        return `player 1 ha vinto con un punteggio di ${player1}`
    } else if (player1 < player2){
        return `player 2 ha vinto con un punteggio di ${player2}`
} else { return `pareggio`}
    
    }

    let tiri = Number(prompt("quanti tiri devono effettuare?"))

    let risultato = Gioco(tiri)
    console.log(risultato);
    