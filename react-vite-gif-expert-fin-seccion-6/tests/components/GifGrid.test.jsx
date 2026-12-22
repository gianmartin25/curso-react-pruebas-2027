//En esta prueba se va a probar el componente GifGrid, que es el que se encarga de mostrar los gifs en pantalla.Pero
// no vamos a probar el hook useFetchGifs, ya que eso ya se probo en el archivo useFetchGifs.test.js, no es responsabilidad
// del GiftGrid probar el hook, ya que el hook es una dependencia del componente GifGrid, por lo que se debe probar por separado.
// Mayormente estamos tratando que nuestras pruebas sean unitarias, y no que tengan una integracion con otras partes de la aplicacion.

import { render, screen } from "@testing-library/react";
import { GifGrid } from "../../src/components/GifGrid";
import { useFetchGifs } from "../../src/hooks/useFetchGifs";

jest.mock("../../src/hooks/useFetchGifs");

describe("Pruebas en <GifGrid />", () => {
  const category = "One Punch";

  test("debe de mostrar el loading inicialmente", () => {
    useFetchGifs.mockReturnValue({
      images: [],
      isLoading: true,
    });

    render(<GifGrid category={category} />);
    // screen.debug();
    // const h2 = screen.getByRole("heading", { level: 2 });
    // expect(h2.innerHTML).toBe("Cargando...");
    expect(screen.getByText("Cargando...")).toBeTruthy();
    expect(screen.getByText(category)).toBeTruthy();
  });

  test("debe de mostrar items cuando se cargan imagenes con useFetchGifs", async () => {
    const gifs = [
      {
        id: "ABC",
        title: "Cualquier cosa",
        url: "https://localhost/cualquier.jpg",
      },
      {
        id: "123",
        title: "Cualquier cosa",
        url: "https://localhost/cualquier.jpg",
      },
    ];
    useFetchGifs.mockReturnValue({
      images: gifs,
      isLoading: false, 
    });
    render(<GifGrid category={category} />);
    expect(screen.getAllByRole("img").length).toBe(gifs.length);
  });
});
