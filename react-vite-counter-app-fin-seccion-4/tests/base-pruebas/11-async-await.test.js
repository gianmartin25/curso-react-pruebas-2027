import { getImagen } from "../../src/base-pruebas/11-async-await";

describe("Pruebas en 11-async-await.test.js", () => {
  test("getImagen debe retornar un url de una imagen", async () => {
    const url = await getImagen();
    // expect(url.includes("http://")).toBe(true);
    expect(typeof url).toBe("string"); 
  });

//   test("getImagen debe retornar un mensaje de error", async () => {
//     const url = await getImagen();
//     console.log(url);
//     expect(url).toBe("No se encóntró la imagen");
//   });
});
