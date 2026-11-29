"use client";

import Filter from "@/components/Filter";
import Logo from "@/components/Logo";
import MyImage from "@/components/MyImageCompnt";
import PendingTasks from "@/components/PendingTasks";
import Search from "@/components/Search";
import ToDoForm from "@/components/ToDoForm";
import ApiFail from "@/components/apiFail";
import Image from "next/image";
import { useEffect, useState } from "react";
import Todo from "../components/Todo";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const API_URL = `${BASE_PATH}/api/todos`;

export default function App() {
  const [todoList, setTodoList] = useState<TodoItem[] | undefined>(undefined);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Asc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Falha ao carregar tarefas: ${response.status}`);
        }

        const todos: unknown = await response.json();
        if (!Array.isArray(todos)) {
          throw new Error("Resposta inválida ao carregar tarefas");
        }
        setTodoList(todos as TodoItem[]);
      } catch (error) {
        console.error(error);
        setTodoList(undefined);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleAddTodo = async (title: string, category: string) => {
    const todoItem = {
      id:
        (todoList?.reduce(
          (highestId, todo) => Math.max(highestId, todo.id),
          0,
        ) ?? 0) + 1,
      title,
      category,
      isCompleted: false,
    };

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todoItem),
    });
    if (!response.ok) {
      throw new Error(`Falha ao criar tarefa: ${response.status}`);
    }
    const createdTodo = (await response.json()) as TodoItem;

    setFilter("All");
    setSearch("");
    setTodoList((todos) => [...(todos ?? []), createdTodo]);
  };

  const handleRemoveTodo = async (id: number) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Falha ao excluir tarefa: ${response.status}`);
    }
    setTodoList((todos) => todos?.filter((todo) => todo.id !== id));
  };

  const handleCompleteTodo = async (id: number) => {
    const todo = todoList?.find((item) => item.id === id);
    if (!todo) {
      return;
    }

    const response = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ isCompleted: !todo.isCompleted }),
    });
    if (!response.ok) {
      throw new Error(`Falha ao concluir tarefa: ${response.status}`);
    }
    const updatedTodo = (await response.json()) as TodoItem;
    setTodoList((todos) =>
      todos?.map((item) => (item.id === id ? updatedTodo : item)),
    );
  };

  const handleEditTodo = async (id: number) => {
    const todo = todoList?.find((item) => item.id === id);
    if (!todo) {
      return;
    }

    const title = window.prompt("Título da tarefa:", todo.title);
    if (title === null) {
      return;
    }
    const category = window.prompt("Categoria da tarefa:", todo.category);
    if (category === null) {
      return;
    }

    const response = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, category }),
    });
    if (!response.ok) {
      throw new Error(`Falha ao editar tarefa: ${response.status}`);
    }
    const updatedTodo = (await response.json()) as TodoItem;
    setTodoList((todos) =>
      todos?.map((item) => (item.id === id ? updatedTodo : item)),
    );
  };

  if (loading) {
    return (
      <p style={{ textAlign: "center" }}>
        <Image
          src={`${BASE_PATH}/check-list.png`}
          alt=""
          width={300}
          height={300}
          priority={true}
        />
        <br />
        Carregando...
      </p>
    );
  }

  if (todoList === undefined) {
    return (
      <p style={{ textAlign: "center" }}>
        <ApiFail />
      </p>
    );
  }

  return (
    <>
      {!loading && todoList && (
        <div className="p-10 app">
          <h1>
            <Logo /> Pra Fazê !
          </h1>
          <h5 style={{ textAlign: "right" }}>( Meu 1º Front-End ! )</h5>
          <ToDoForm addTodo={handleAddTodo} />
          <Filter
            filter={filter}
            setFilter={setFilter}
            setSort={setSort}
            todos={todoList}
            setTodos={setTodoList}
            handleRemoveTodo={handleRemoveTodo}
          />
          <div className="todo-list">
            <Search search={search} setSearch={setSearch} />
            <div className="todo-panel">
              <h2>Lista de afazeres:</h2>
              <div>
                <PendingTasks todoList={todoList} />
              </div>
            </div>

            {todoList?.length === 0 && (
              <div>
                <h4> Não há tarefas! </h4>
                <p>Crie..</p>
                <MyImage />
              </div>
            )}
            {todoList
              .filter((todo) => {
                if (filter === "All") {
                  return true;
                } else if (filter === "Completed") {
                  return todo.isCompleted;
                } else {
                  return !todo.isCompleted;
                }
              })
              .filter((todo) =>
                todo.title.toLowerCase().includes(search.toLowerCase())
              )
              .sort((a, b) =>
                sort === "Asc"
                  ? a.title.localeCompare(b.title)
                  : b.title.localeCompare(a.title)
              )
              .map((todo) => (
                <Todo
                  key={todo.id}
                  todoItem={todo}
                  removeTodo={handleRemoveTodo}
                  completeTodo={handleCompleteTodo}
                  editTodo={handleEditTodo}
                />
              ))}
          </div>
          {/* <MyHooks />
          <List />
          <RenderCond x={5} y={10} className="box" />
          <MyFragment divtype={"box"} />
          <MyContainer>
            <h3>Este é o filho do Container!</h3>
              </MyContainer>*/}
        </div>
      )}
    </>
  );
}
