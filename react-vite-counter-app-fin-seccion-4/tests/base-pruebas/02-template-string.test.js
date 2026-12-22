import { getSaludo } from "../../src/base-pruebas/02-template-string";

describe('Pruebas en 02-templeate-string', () => {
    test('getSaludo debe de retornar un "Hola Martin"', () => {
        const nombre = 'Martin';
        const saludo = getSaludo(nombre);
        expect(saludo).toBe('Hola ' + nombre);
    })
 })