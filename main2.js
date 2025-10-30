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

let urturn = true
let chosenATK = 0 
let reached = true 


function pile_face() {
    let tosschoice = 0 // choix pile ou face
    let tosscoin = 0 // piece
    let youstart
    console.log("Qui commence ?");
    tosschoice = parseInt(prompt("PILE (0) ou FACE (1) ? : "));
    tosscoin = Math.round(Math.random()); // lancer de piece 

    if (tosscoin == tosschoice) {
        console.log("Vous commencez !\n");
        return youstart = true
    } else {
        console.log("Votre adversaire commence !\n");
        return youstart = false
    }
}

function selectATK(player) {
    let userchoice = 0

    if (player.name == "Guerrier du Feu") {

        //affichage attaques
        console.log(`      1. ${player1.atks[0].name}     2. ${player1.atks[1].name}`);
        console.log(`      3. ${player1.atks[2].name}     4. ${player1.atks[3].name}\n`);

        while (userchoice != 1 && userchoice != 2 && userchoice != 3 && userchoice != 4) { // choix utilisateur + cas erreur
            userchoice = parseInt(prompt("Choisissez une attaque : "))
        }
        console.log(`** ${player.name} choisi d'utiliser ${player.atks[userchoice - 1].name} **`); // affichage attaque selectionnée
        return userchoice - 1
    }
    else { // si bot
        userchoice = parseInt(Math.random() * 4) // selection attaque 0 à 3 pour bot
        console.log(`## ${player.name} choisi d'utiliser ${player.atks[userchoice].name} ##`); // affichage attaque selectionnée
        return userchoice
    }
}

function reachTarget(choice, caster, opponent) {
    let hit = Math.random(); // random 0 à 1
    if (hit <= caster.atks[choice].accuracy) {  // compare random et accuracy de l'attaque
        console.log(`${caster.atks[choice].name} a touché !`);
        return true 
    }
    else {
        return false
    }
}

function isDamaged(choice, caster, opponent) {
    if (caster.atks[choice].target == "ennemy") { // check attaque hostile
        console.log(`${opponent.name} perd ${caster.atks[choice].power} PV\n`);
        return opponent.hp = opponent.hp - caster.atks[choice].power // inflige degats
    }
    else{
        console.log(`${caster.name} gagne ${caster.atks[choice].power} PV\n`);
        return caster.hp = caster.hp + caster.atks[choice].power // soigne joueur
    }
}






//Affichage accueil
console.log("\n                    +------------------------------+");
console.log("                    | LES COMBATTANTS DE LA STREET |");
console.log("                    +------------------------------+\n");

console.log("-----REGLES----------");
console.log("Affrontez le Lutin Sombre (IA) au cours d'un duel sans pitié.\nLe combat se termine si les points de vie du Guerrier de Feu (Joueur) ou ceux du Lutin Sombre (IA) tombent à 0.\nA chaque tour, choisissez parmis 4 attaques pour venir à bout de votre adversaire.\nValidez votre sélection en entrant au clavier le chiffre associé à l'attaque.\nAmusez-vous bien !");
console.log("---------------------\n");

// Lancer de piece 
urturn = pile_face();

console.log("FIGHT !\n");
while (player1.hp > 0 && bot1.hp > 0) {
    if (urturn) { // tour joueur
        console.log(`----- ${player1.name} PV : ${player1.hp} ---------- ${bot1.name} PV : ${bot1.hp} -----`); // affichage pv
        chosenATK = selectATK(player1); // selectionne attaque
        reached = reachTarget(chosenATK, player1, bot1); // check touché
        if (reached && chosenATK == 1) {
            player1.hp = isDamaged(chosenATK, player1, bot1); // calcul heal
        }
        else if (reached && chosenATK != 1) {
            bot1.hp = isDamaged(chosenATK, player1, bot1) // calcul degats
        }
        else {
            console.log("L'attaque a raté\n"); // attaque ratée

        }

        urturn = false
    }
    else {
        console.log(`===== ${player1.name} PV : ${player1.hp} ========== ${bot1.name} PV : ${bot1.hp} =====`); // affichage pv
        chosenATK = selectATK(bot1);
        reached = reachTarget(chosenATK, bot1, player1);
        if (reached && chosenATK == 1) {
            bot1.hp = isDamaged(chosenATK, bot1, player1); // calcul heal
        }
        else if (reached && chosenATK != 1) {
            player1.hp = isDamaged(chosenATK, bot1, player1) // calcul degats
        }
        else {
            console.log("L'attaque a raté\n"); // attaque ratée
        }
        urturn = true
        prompt("Appuyez sur 'Entrer' pour passer au tour suivant... ");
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