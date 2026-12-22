import { act, renderHook } from "@testing-library/react";
import { useForm } from "../../src/hooks/useForm";

describe("Pruebas en useForm", () => {
  const initialForm = {
    name: "Martin",
    email: "martin@google.com",
  };

  test("debe de regresar un formulario por defecto", () => {
    const { result } = renderHook(() => useForm(initialForm));

    expect(result.current).toEqual({
      name: initialForm.name,
      email: initialForm.email,
      formState: initialForm,
      onInputChange: expect.any(Function),
      onResetForm: expect.any(Function),
    });
  });

  test("debe de cambiar el valor del formulario (cambiar name)", () => {
    const { result } = renderHook(() => useForm(initialForm));
    const { onInputChange } = result.current;
    act(() => {
      onInputChange({
        target: {
          name: "name",
          value: "Pablo",
        },
      });
    });
    expect(result.current.name).toBe("Pablo");
    expect(result.current.formState.name).toBe("Pablo");
  });

  test("debe de realizar el reset del formulario", () => {
    const { result } = renderHook(() => useForm(initialForm));
    const { onInputChange, onResetForm } = result.current;
    act(() => {
      onInputChange({
        target: {
          name: "name",
          value: "Pablo",
        },
      });
      onResetForm();
    });
    expect(result.current.name).toBe(initialForm.name);
    expect(result.current.formState.name).toBe(initialForm.name);
  });
});

// const { result } = renderHook(() => useForm(initialForm));
// const newName = "Pablo";
// const event = {
//   target: {
//     name: "name",
//     value: newName,
//   },
// };

// result.current.onInputChange(event);

// expect(result.current).toEqual({
//   ...initialForm,
//   formState: {
//     ...initialForm,
//     name: newName,
//   },
//   onInputChange: expect.any(Function),
//   onResetForm: expect.any(Function),
// });
