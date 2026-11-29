import { delay, http, HttpResponse } from "msw";

const STORAGE_KEY = "grupo-de-estudos.todos";
const API_URL = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/api/todos`;

const seedTodos: TodoItem[] = [
  { id: 1, title: "Fazer café", category: "home", isCompleted: true },
  { id: 2, title: "Estudar React", category: "work", isCompleted: true },
  {
    id: 3,
    title: "Estudar React Native",
    category: "work",
    isCompleted: true,
  },
  { id: 4, title: "Estudar Node", category: "work", isCompleted: false },
  {
    id: 5,
    title: "Estudar Typescript",
    category: "work",
    isCompleted: false,
  },
  { id: 6, title: "lavar o carro", category: "home", isCompleted: false },
];

const isTodoItem = (value: unknown): value is TodoItem => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const todo = value as Record<string, unknown>;
  return (
    typeof todo.id === "number" &&
    typeof todo.title === "string" &&
    typeof todo.category === "string" &&
    (todo.isCompleted === undefined ||
      typeof todo.isCompleted === "boolean")
  );
};

const readTodos = (): TodoItem[] => {
  const storedTodos = localStorage.getItem(STORAGE_KEY);

  if (storedTodos === null) {
    writeTodos(seedTodos);
    return [...seedTodos];
  }

  const parsedTodos: unknown = JSON.parse(storedTodos);
  if (!Array.isArray(parsedTodos) || !parsedTodos.every(isTodoItem)) {
    throw new Error(`Dados inválidos em localStorage: ${STORAGE_KEY}`);
  }

  return parsedTodos;
};

const writeTodos = (todos: TodoItem[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

const nextId = (todos: TodoItem[]) =>
  todos.reduce((highestId, todo) => Math.max(highestId, todo.id), 0) + 1;

export const handlers = [
  http.get(API_URL, async () => {
    await delay(150);
    return HttpResponse.json(readTodos());
  }),

  http.post(API_URL, async ({ request }) => {
    await delay(150);
    const payload = (await request.json()) as Partial<TodoItem>;
    const todos = readTodos();
    const todo: TodoItem = {
      id:
        typeof payload.id === "number" && !todos.some(({ id }) => id === payload.id)
          ? payload.id
          : nextId(todos),
      title: String(payload.title ?? ""),
      category: String(payload.category ?? ""),
      isCompleted: Boolean(payload.isCompleted),
    };

    writeTodos([...todos, todo]);
    return HttpResponse.json(todo, { status: 201 });
  }),

  http.patch(`${API_URL}/:id`, async ({ params, request }) => {
    await delay(150);
    const id = Number(params.id);
    const payload = (await request.json()) as Partial<TodoItem>;
    const todos = readTodos();
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
      return HttpResponse.json(
        { message: `Todo ${id} não encontrado` },
        { status: 404 },
      );
    }

    const updatedTodo = { ...todos[index], ...payload, id };
    const updatedTodos = [...todos];
    updatedTodos[index] = updatedTodo;
    writeTodos(updatedTodos);
    return HttpResponse.json(updatedTodo);
  }),

  http.put(`${API_URL}/:id`, async ({ params, request }) => {
    await delay(150);
    const id = Number(params.id);
    const payload = (await request.json()) as Omit<TodoItem, "id">;
    const todos = readTodos();
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
      return HttpResponse.json(
        { message: `Todo ${id} não encontrado` },
        { status: 404 },
      );
    }

    const updatedTodo: TodoItem = { ...payload, id };
    const updatedTodos = [...todos];
    updatedTodos[index] = updatedTodo;
    writeTodos(updatedTodos);
    return HttpResponse.json(updatedTodo);
  }),

  http.delete(`${API_URL}/:id`, async ({ params }) => {
    await delay(150);
    const id = Number(params.id);
    const todos = readTodos();

    if (!todos.some((todo) => todo.id === id)) {
      return HttpResponse.json(
        { message: `Todo ${id} não encontrado` },
        { status: 404 },
      );
    }

    writeTodos(todos.filter((todo) => todo.id !== id));
    return new HttpResponse(null, { status: 204 });
  }),
];
