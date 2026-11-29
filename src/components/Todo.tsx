import { DeleteOutlined } from "@mui/icons-material";

export type ToDoProps = {
  todoItem: TodoItem;
  removeTodo: (id: number) => void;
  completeTodo: (id: number) => void;
  editTodo: (id: number) => void;
};

const Todo = ({
  todoItem,
  editTodo,
  removeTodo,
  completeTodo,
}: ToDoProps) => {
  return (
    <div className="todo">
        <div
          className="text"
          style={{ textDecoration: todoItem.isCompleted ? "line-through" : "" }}
        >
          <h4>{todoItem.title}</h4>
          <p></p>
          <div className="category">
            <p>({todoItem.category})</p>
          </div>
        </div>
        <div className="button" style={{ display: "flex" }}>
          <button type="button" className="edit" onClick={() => editTodo(todoItem.id)}>
            editar
          </button>
          <button type="button" className="complete" onClick={() => completeTodo(todoItem.id)}>
            concluído
          </button>
          <button
            type="button"
            className="remove"
            onClick={() => removeTodo(todoItem.id)}
          >
            <DeleteOutlined fontSize="medium" />
          </button>
        </div>
      </div>
  );
};

export default Todo;
