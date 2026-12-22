import { renderHook, waitFor } from "@testing-library/react";
import { useFetchGifs } from "../../src/hooks/useFetchGifs";

describe("Pruebas en el hook useFetchGifs", () => {
  test("debe de retornar el estado inicial", () => {
    const { result } = renderHook(() => useFetchGifs("One Punch"));
    const { images, isLoading } = result.current;
    expect(images.length).toBe(0);
    expect(isLoading).toBeTruthy();
  });

  test("debe de retornar un arreglo de imgs y el loading en false", async () => {
    const { result } = renderHook(() => useFetchGifs("One Punch"));
    // await waitFor(
    //   () => {
    //     const { images, isLoading } = result.current;
    //     expect(images.length).toBe(10);
    //     expect(isLoading).toBeFalsy();
    //   },
    //   //si no se resuelve la promesa en 5 segundos, falla la prueba
    //   { timeout: 5000 }
    // );
    //OTRA FORMA DE HACERLO
    await waitFor(() =>
      expect(result.current.images.length).toBeGreaterThan(0)
    );

    const { images, isLoading } = result.current;
    expect(images.length).toBe(10);
    expect(isLoading).toBeFalsy();
  });
});
