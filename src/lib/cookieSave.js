export const SAVE_KEY = 'learnnode.cookie-clicker.v1';

const defaults = [
    { name: 'Cursor', price: 15, cps: 0.1, count: 0 },
    { name: 'Grandma', price: 100, cps: 1, count: 0 },
    { name: 'Farm', price: 1000, cps: 10, count: 0 },
    { name: 'Factory', price: 10000, cps: 100, count: 0 },
];

export function newGame() {
    return { cookies: 0, buildings: defaults.map(b => ({ ...b })) };
}

export function deserialize(raw) {
    if (!raw) return newGame();
    try {
        const saved = JSON.parse(raw);
        if (saved.version !== 1 || typeof saved.cookies !== 'number' ||
            !Number.isFinite(saved.cookies) || saved.cookies < 0 ||
            !Array.isArray(saved.buildings)) return newGame();
        const buildings = defaults.map(base => {
            const b = saved.buildings.find(item => item && item.name === base.name);
            if (!b || !Number.isSafeInteger(b.count) || b.count < 0 ||
                !Number.isSafeInteger(b.price) || b.price < base.price) {
                return { ...base };
            }
            return { ...base, count: b.count, price: b.price };
        });
        return { cookies: saved.cookies, buildings };
    } catch {
        return newGame();
    }
}

export function saveGame(storage, cookies, buildings) {
    try {
        storage.setItem(SAVE_KEY, JSON.stringify({
            version: 1, cookies,
            buildings: buildings.map(({ name, price, count }) => ({ name, price, count })),
        }));
        return true;
    } catch { return false; }
}

export function loadGame(storage) {
    try { return deserialize(storage.getItem(SAVE_KEY)); }
    catch { return newGame(); }
}
