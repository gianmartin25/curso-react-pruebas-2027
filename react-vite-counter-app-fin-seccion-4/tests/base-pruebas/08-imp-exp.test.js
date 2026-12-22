import { getHeroeById, getHeroesByOwner } from "../../src/base-pruebas/08-imp-exp";

describe("Pruebas en 08-imp-exp", () => {
    test("getHeroById debe de retornar un heroe por ID", () => {
        const id = 1;
        const hero = getHeroeById(id);
        expect(hero).toEqual({ id: 1, name: 'Batman', owner: 'DC' });
    });

    test("getHeroById debe de retornar undefined si heroe no existe", () => {
        const id = 100;
        const hero = getHeroeById(id);
        expect(hero).toBeFalsy();
    });

    test("getHeroesByOwner debe de retornar un arreglo con los heroes de DC", () => {
        const owner = 'DC';
        const heroes = getHeroesByOwner(owner);
        const countDC = 3;
        expect(heroes).toEqual(heroes.filter(hero => hero.owner === owner));
        expect(heroes.length).toBe(countDC);
    });
    

    test("getHeroesByOwner debe de retornar un arreglo con los heroes de Marvel", () => {
        const owner = 'Marvel';
        const heroes = getHeroesByOwner(owner);
        const countMarvel = 2;
        expect(heroes).toEqual([
            { id: 2, name: 'Spiderman', owner: 'Marvel' },
            { id: 5, name: 'Wolverine', owner: 'Marvel' }
        ]);
        expect(heroes.length).toBe(countMarvel);
    });
});