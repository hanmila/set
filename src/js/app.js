export class Team {
    constructor() {
        this.members = new Set();
    }

    add(Character) {
        if (this.members.has(Character)) {
            throw Error('Такой объект уже существует в команде');
        }
        this.members.add(Character);
    }

    addAll(...characters) {
        characters.forEach(character => {
            this.members.add(character);
        });

    }

    toArray() {
        return Array.from(this.members);
    }
}