import test from 'node:test';
import assert from 'node:assert/strict';
import { SAVE_KEY, newGame, deserialize, saveGame, loadGame } from '../src/lib/cookieSave.js';

function fakeStorage() {
    const data = new Map();
    return { getItem: key => data.get(key) ?? null, setItem: (key, val) => data.set(key, val) };
}

test('fresh start and malformed saves', () => {
    for (const raw of [null, '{}', 'invalid', '{"version":1,"cookies":-1,"buildings":[]}'])
        assert.deepEqual(deserialize(raw), newGame());
});
test('reload restores cookies, counts, prices and CPS', () => {
    const storage = fakeStorage();
    const game = newGame();
    game.cookies = 42.5;
    game.buildings[0].count = 2;
    game.buildings[0].price = 21;
    assert.equal(saveGame(storage, game.cookies, game.buildings), true);
    assert.deepEqual(loadGame(storage), game);
    assert.equal(loadGame(storage).buildings[0].cps, 0.1);
});
test('unknown or damaged fields do not corrupt defaults', () => {
    const game = deserialize(JSON.stringify({version:1,cookies:7,buildings:[
        {name:'Cursor',count:1,price:18,cps:999},
        {name:'Grandma',count:-3,price:1}
    ]}));
    assert.equal(game.buildings[0].cps, 0.1);
    assert.equal(game.buildings[0].count, 1);
    assert.deepEqual(game.buildings[1], newGame().buildings[1]);
});
test('reset state survives reload', () => {
    const storage = fakeStorage();
    storage.setItem(SAVE_KEY, '{"version":1,"cookies":999,"buildings":[]}');
    const fresh = newGame();
    assert.equal(saveGame(storage, fresh.cookies, fresh.buildings), true);
    assert.deepEqual(loadGame(storage), fresh);
});
test('blocked storage does not crash the game', () => {
    const storage = { getItem(){throw new Error('blocked')}, setItem(){throw new Error('blocked')} };
    assert.deepEqual(loadGame(storage),newGame());
    assert.equal(saveGame(storage,0,[]),false);
});
