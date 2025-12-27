import { Team } from '../app.js';

test('throw error when adding dublicated character', () => {
    const team = new Team();
    character1 = { name: 'Маг' };

    team.add(character1);
    expect(() => team.add(character1)).toThrow('Такой объект уже существует в команде');
});

test('add a character to the team', () => {
    const team = new Team();
    character1 = { name: 'Маг' };

    team.add(character1);
    expect(team.members.has(character1)).toBe(true);
});

test('add all characters to the team', () => {
    const team = new Team();
    character1 = { name: 'Маг' };
    character2 = { name: 'Воин' };

    team.addAll(character1, character2);

    expect(team.members.size).toBe(2);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.has(character2)).toBe(true);
});

test('convert to array', () => {
    const team = new Team();
    character1 = { name: 'Маг' };
    character2 = { name: 'Воин' };

    team.addAll(character1, character2);
    const result = team.toArray();

    expect(Array.isArray(result)).toBe(true);
    expect(team.toArray(result)).toEqual([character1, character2]);
});