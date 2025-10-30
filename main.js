
const prompt = require('prompt-sync')()

let atk1 = {
    name: "Frappe Rapide",
    power: 10,
    accuracy: 1 / 2,
    target: "ennemy",
}
let atk2 = {
    name: "Soin léger",
    power: 15,
    accuracy: 1 / 3,
    target: "self",
}
let atk3 = {
    name: "Coup Puissant",
    power: 20,
    accuracy: 1 / 3,
    target: "ennemy"
}
let atk4 = {
    name: "Frappe Dévastatrice",
    power: 30,
    accuracy: 1 / 4,
    target: "ennemy"
}


let player1 = {
    name: "Guerrier du Feu",
    hp: 100,
    atks: [atk1, atk2, atk3, atk4]
}

let bot1 = {
    name: "Sombre Lutin",
    hp: 100,
    atks: [atk1, atk2, atk3, atk4]
}

let tosschoice = 0 // choix pile ou face
let tosscoin = 0 // piece
let urturn = true
let userchoice = 0 // choix utilisateur
let hit = 0 // attacque reussie si hit < accuracy


//Affichage accueil
console.log("\n                    +------------------------------+");
console.log("                    | LES COMBATTANTS DE LA STREET |");
console.log("                    +------------------------------+\n");

console.log("-----REGLES----------");
console.log("Affrontez le Lutin Sombre (IA) au cours d'un duel sans pitié.\nLe combat se termine si les points de vie du Guerrier de Feu (Joueur) ou ceux du Lutin Sombre (IA) tombent à 0.\nA chaque tour, choisissez parmis 4 attaques pour venir à bout de votre adversaire.\nValidez votre sélection en entrant au clavier le chiffre associé à l'attaque.\nAmusez-vous bien !");
console.log("---------------------\n");

// Lancer de piece
console.log("Qui commence ?");
tosscoin = parseInt(prompt("PILE (0) ou FACE (1) ? : "));
tosscoin = Math.round(Math.random());

if (tosscoin == tosschoice) {
    urturn = true
    console.log("Vous commencez !\n");

} else {
    urturn = false
    console.log("Votre adversaire commence !\n");

}
console.log("FIGHT !\n");
while (player1.hp > 0 && bot1.hp > 0) {
    if (urturn) { // tour joueur
        console.log(`----- ${player1.name} PV : ${player1.hp} ---------- ${bot1.name} PV : ${bot1.hp} -----`); // affichage pv
        //affichage attaques
        console.log(`      1. ${player1.atks[0].name}     2. ${player1.atks[1].name}`);
        console.log(`      3. ${player1.atks[2].name}     4. ${player1.atks[3].name}\n`);

        while (userchoice != 1 && userchoice != 2 && userchoice != 3 && userchoice != 4) { // choix utilisateur + cas erreur
            userchoice = parseInt(prompt("Choisissez une attaque : "))
        }
        console.log(`** ${player1.name} choisi d'utiliser ${player1.atks[userchoice - 1].name} **`); // affichage attaque selectionnée
        hit = Math.random();
        //si touché + attaque degats
        if (hit <= player1.atks[userchoice - 1].accuracy && player1.atks[userchoice - 1].target == "ennemy") {
            console.log(`${bot1.name} perd ${player1.atks[userchoice - 1].power} PV\n`);
            bot1.hp = bot1.hp - player1.atks[userchoice - 1].power
            // si touché + attaque soin
        } else if (hit <= player1.atks[userchoice - 1].accuracy && player1.atks[userchoice - 1].target == "self") {
            console.log(`${player1.name} gagne ${player1.atks[userchoice - 1].power} PV\n`);
            player1.hp = player1.hp + player1.atks[userchoice - 1].power
        } else {
            console.log("L'attaque a raté\n"); // attaque ratée

        }
        urturn = false
        userchoice = 0 //reset choix 
    } else { // tour bot
        console.log(`===== ${player1.name} PV : ${player1.hp} ========== ${bot1.name} PV : ${bot1.hp} =====`);
        userchoice = parseInt(Math.random() * 4) // selection attaque 0 à 3 pour bot
        console.log(`## ${bot1.name} choisi d'utiliser ${bot1.atks[userchoice].name} ##`); // affichage attaque selectionnée
        hit = Math.random();
        //si touché + attaque degats
        if (hit <= bot1.atks[userchoice].accuracy && bot1.atks[userchoice].target == "ennemy") {
            console.log(`${player1.name} perd ${bot1.atks[userchoice].power} PV\n`);
            player1.hp = player1.hp - bot1.atks[userchoice].power
            // si touché + attaque soin
        } else if (hit <= bot1.atks[userchoice].accuracy && bot1.atks[userchoice].target == "self") {
            console.log(`${bot1.name} gagne ${bot1.atks[userchoice].power} PV\n`);
            bot1.hp = bot1.hp + bot1.atks[userchoice].power
        } else {
            console.log("L'attaque a raté\n"); // attaque ratée

        }
        urturn = true
        userchoice = 0
        console.log("#--------------------------------------------------------------------#\n");
        
    }
}
//Affichage fin de partie
console.log("\n***** PARTIE TERMINEE *****\n");
if (player1.hp > 0) {
    console.log("     Vous avez gagné !     \n");
}
else {
    console.log("     Vous avez perdu !     \n");
}
console.log("---------------------------");

