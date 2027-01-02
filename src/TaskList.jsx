import { useContext } from 'react';
import { ThemeContext } from './ThemeContext.js';

function TaskList({ tasks, onToggle, onDelete }) {
  const { isDark } = useContext(ThemeContext);

  if (tasks.length === 0) {
    return <p>タスクはまだありません</p>;
  }

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <>
      <p>
        全 {tasks.length} 件 / 完了 {completedCount} 件
      </p>
      <ul className={isDark ? 'dark' : ''}>
        {tasks.map((task) => (
          <li key={task.id}>
            <label className={task.completed ? 'completed' : ''}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
              />
              {task.title}
            </label>
            <button type="button" onClick={() => onDelete(task.id)}>
              削除
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TaskList;
