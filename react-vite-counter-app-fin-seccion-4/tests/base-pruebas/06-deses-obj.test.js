import { usContext } from "../../src/base-pruebas/06-deses-obj";

describe("Pruebas en 06-deses-obj", () => {
  test("debe de retornar un objeto", () => {
    const name = "Martin";
    const age = 21;
    const rango = "Capitán";
    const clave = 123;
    const user = usContext({ clave, nombre: name, edad: age, rango });

    expect(user).toEqual({
      nombreClave: clave,
      anios: age,
      latlng: {
        lat: 14.1232,
        lng: -12.3232,
      },
    });
  });
  
});
