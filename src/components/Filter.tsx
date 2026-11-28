export type FilterProps = {
  filter: string;
  setFilter: (filter: string) => void;
  setSort: (sort: string) => void;
  todos: TodoItem[];
  setTodos: (todos: TodoItem[]) => void;
  handleRemoveTodo: (id: number) => void;
};

const Filter = ({
  filter,
  setFilter,
  setSort,
  handleRemoveTodo,
  setTodos,
  todos,
}: FilterProps) => {
  return (
    <div className="filter">
      <h2>Filtrar</h2>
      <div className="filter-options">
        <div>
          <h4>Status:</h4>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">Todos</option>
            <option value="Completed">Completos</option>
            <option value="Incomplete">Incompletos</option>
          </select>
        </div>
        <div>
          <h4>Ordem alfabética:</h4>
          <button type="button" onClick={() => setSort("Asc")}>{"(->)"} Asc</button>
          <button type="button" onClick={() => setSort("Desc")}>{"(<-)"}Desc</button>
        </div>
      </div>
      {/* <RemoveAllCompleted value={setFilter}/> */}
      <button
        type="button"
        className="remove"
        onClick={async () => {
          console.log("excluindo somente as tarefas completas!");
          const newTodos = todos ? [...todos] : [];
          const nonCompletedTodos = newTodos.filter(
            (todo) => !todo.isCompleted
          );
          console.log(`nonCompleted: ${nonCompletedTodos}`);
          // await
          // setTodos(nonCompletedTodos);
          const completedTodos = newTodos.filter(
            (todo) => todo.isCompleted
          );
          console.log(`completed: ${completedTodos}`);

          await Promise.all(
            completedTodos.map((todo) => handleRemoveTodo(todo.id))
          );
          setTodos(nonCompletedTodos);
        }}
      >
        Excluir tarefas completas
      </button>
    </div>
  );
};

export default Filter;
