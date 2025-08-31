import checkHealth from '../health';

test('health > 50 returns "healthy"', () => {
    const character = { name: 'Маг', health: 90 };
    expect(checkHealth(character)).toBe('healthy');
});

test('health between 15 and 50 returns "wounded"', () => {
    const character = { name: 'Лучник', health: 30 };
    expect(checkHealth(character)).toBe('wounded');
});

test('health < 15 returns "critical"', () => {
    const character = { name: 'Мечник', health: 10 };
    expect(checkHealth(character)).toBe('critical');
});