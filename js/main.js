class Character {
    constructor(name, health, attackPower, specialMove, tauntLine) {
        this.name = name;
        this.health = health;
        this.attackPower = attackPower;
        this.specialMove = specialMove;
        this.tauntLine = tauntLine;
    }

    taunt() {
        console.log(`${this.name}: "${this.tauntLine}"`);
    }

    attack(opponent) {
        console.log(`${this.name} attacks ${opponent.name} for ${this.attackPower} damage.`);
        opponent.health = Math.max(0, opponent.health - this.attackPower);
        console.log(`${opponent.name} has ${opponent.health} health left.`);
        if (opponent.health === 0) console.log(`${opponent.name} is down!`);
    }

    useSpecial(opponent) {
        console.log(`${this.name} uses ${this.specialMove}!`);
        // fixed power values for each fighter
        if (this.name === "Naruto Uzumaki") {
            opponent.health = Math.max(0, opponent.health - 80);
            console.log(`A massive Rasengan blasts ${opponent.name} for 80 damage.`);
        } else if (this.name === "Sasuke Uchiha") {
            opponent.health = Math.max(0, opponent.health - 90);
            console.log(`Indra's Arrow pierces ${opponent.name} for 90 damage.`);
        } else if (this.name === "Gaara of the Sand") {
            opponent.health = Math.max(0, opponent.health - 70);
            this.health += 30;
            console.log(`A sand tsunami crushes ${opponent.name} for 70 damage. Gaara gains 30 health.`);
        }
        console.log(`${opponent.name} has ${opponent.health} health left.`);
        if (opponent.health === 0) console.log(`${opponent.name} is down!`);
    }
}

/* Characters */
let naruto = new Character("Naruto Uzumaki", 170, 22, "Kurama Rasengan", "I never go back on my word—that's my nindo!");
let sasuke = new Character("Sasuke Uchiha", 150, 24, "Indra's Arrow", "You're just another obstacle in my path.");
let gaara = new Character("Gaara of the Sand", 180, 20, "Sand Tsunami", "Your existence ends here... crushed by sand.");

/* Fight */
console.log("=== Battle Start: Naruto vs Sasuke vs Gaara ===");
console.log("The arena falls silent as three shinobi face off.");

console.log("Naruto clenches his fists, fire in his eyes.");
console.log("Sasuke smirks coldly, lightning dancing at his fingertips.");
console.log("Gaara remains silent, the sand shifting protectively around him.");
console.log("The crowd falls silent as the battle begins...");

console.log("Round 1: Sasuke strikes first.");
sasuke.attack(gaara);

console.log("Round 2: Gaara retaliates.");
gaara.useSpecial(naruto);

console.log("Round 2: Naruto strikes back.");
naruto.useSpecial(sasuke);

console.log("Round 3: Sasuke unleashes his ultimate technique.");
sasuke.useSpecial(gaara);

console.log("Battle Ends.");
console.log(`Final Health - Naruto: ${naruto.health} | Sasuke: ${sasuke.health} | Gaara: ${gaara.health}`);

let winner = [naruto, sasuke, gaara].sort((a, b) => b.health - a.health)[0];
console.log(`Winner: ${winner.name} with ${winner.health} health left.`);
console.log(`The crowd erupts as ${winner.name} claims victory!`);
