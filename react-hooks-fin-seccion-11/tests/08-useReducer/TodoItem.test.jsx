import { fireEvent, render, screen } from "@testing-library/react";
import { TodoItem } from "../../src/08-useReducer/TodoItem";

describe("Pruebas en el componente <TodoItem />", () => {
  const todo = {
    id: 1,
    descripcion: "Piedra del Alma",
    done: false,
  };

  const onDeleteTodoMock = jest.fn();
  const onToggleTodoMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("debe de mostrar el Todo pendiente de completar", () => {
    render(
      <TodoItem
        todo={todo}
        onDeleteTodo={onDeleteTodoMock}
        onToggleTodo={onToggleTodoMock}
      />
    );
    const liElement = screen.getByRole("listitem");
    expect(liElement.className).toBe(
      "list-group-item d-flex justify-content-between"
    );

    const spanElement = screen.getByTestId("todo-description");
    expect(spanElement.className).toBe("align-self-center ");
  });

  test("debe de mostrar el Todo completado", () => {
    const todoDone = {
      ...todo,
      done: true,
    };

    render(
      <TodoItem
        todo={todoDone}
        onDeleteTodo={onDeleteTodoMock}
        onToggleTodo={onToggleTodoMock}
      />
    );
    const spanElement = screen.getByTestId("todo-description");
    expect(spanElement.className).toContain("text-decoration-line-through");
  });

  test("span debe llamar el toggleTodo cuando se hace click", () => {
    render(
      <TodoItem
        todo={todo}
        onDeleteTodo={onDeleteTodoMock}
        onToggleTodo={onToggleTodoMock}
      />
    );
    const spanElement = screen.getByTestId("todo-description");
    fireEvent.click(spanElement);
    expect(onToggleTodoMock).toHaveBeenCalledTimes(1);
    expect(onToggleTodoMock).toHaveBeenCalledWith(todo.id);
  });

  test("button debe llamar el onDeleteTodo cuando se hace click", () => {
    render(
      <TodoItem
        todo={todo}
        onDeleteTodo={onDeleteTodoMock}
        onToggleTodo={onToggleTodoMock}
      />
    );
    const buttonElement = screen.getByRole("button");
    fireEvent.click(buttonElement);
    expect(onDeleteTodoMock).toHaveBeenCalledTimes(1);
    expect(onDeleteTodoMock).toHaveBeenCalledWith(todo.id);
  });
});
