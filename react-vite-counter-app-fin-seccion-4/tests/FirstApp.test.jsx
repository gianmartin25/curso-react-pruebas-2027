import { FirstApp } from "../src/FirstApp";
import { getAllByText, render } from "@testing-library/react";
import { act } from "react";

describe("Pruebas en <FirstApp/>", () => {
  test("debe de hacer match con el snapshot", () => {
    const title = "Hola, soy Goku";
    console.log(act);

    const { container } = render(<FirstApp title={title} />);
    // console.log(container);
    //utilizar el snapshot en componentes que no cambian mucho,la prueba no pasa si el snapshot no es igual al que se tiene
    expect(container).toMatchSnapshot();
  });

  test("debe de mostrar el titulo en un h1", () => {
    const title = "Hola, soy Goku";
    const { container, getByText, getByTestId } = render(
      <FirstApp title={title} />
    );
    const titleText = getByText(title);
    expect(titleText).toBeTruthy();
    expect(getByTestId("test-title").innerHTML).toBe(title);
    // const h1 = container.querySelector("h1");
    // expect(h1.innerHTML).toContain(title);
  });

  test("debe de mostrar el subtitulo enviado por props", () => {
    const title = "Hola, soy Goku";
    const subTitle = "Soy un subtitulo";
    const { getByText, getAllByText } = render(
      <FirstApp title={title} subTitle={subTitle} />
    );
    // expect(getByText(subTitle)).toBeTruthy();
    expect(getAllByText(subTitle).length).toBe(2);
  });
});
