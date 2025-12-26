import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../features/tasks/taskSlice";

const ListTask = () => {
  const { tasks, filter } = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter("all"))}>Tous</button>
        <button onClick={() => dispatch(setFilter("done"))}>Faits</button>
        <button onClick={() => dispatch(setFilter("notDone"))}>Pas faits</button>
      </div>

      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
