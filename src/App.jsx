import { useContext, useReducer } from 'react';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';
import { ThemeContext } from './ThemeContext.js';
import { ThemeProvider } from './ThemeProvider.jsx';

const initialState = {
  tasks: [],
  history: [],
};

// 実務では reducer を tasksReducer.js のような別ファイルに切り出すことが多いが、
// この課題ではサンプルコードの構成に合わせて App.jsx に置いている
function tasksReducer(state, action) {
  switch (action.type) {
    case 'add':
      return {
        history: [...state.history, state.tasks],
        tasks: [
          ...state.tasks,
          { id: action.id, title: action.title, completed: false },
        ],
      };
    case 'toggle':
      return {
        history: [...state.history, state.tasks],
        tasks: state.tasks.map((task) =>
          task.id === action.id
            ? { ...task, completed: !task.completed }
            : task,
        ),
      };
    case 'delete':
      return {
        history: [...state.history, state.tasks],
        tasks: state.tasks.filter((task) => task.id !== action.id),
      };
    case 'undo':
      if (state.history.length === 0) return state;
      return {
        history: state.history.slice(0, -1),
        tasks: state.history[state.history.length - 1],
      };
    default:
      return state;
  }
}

function AppContent() {
  const [state, dispatch] = useReducer(tasksReducer, initialState);
  const { isDark, setIsDark } = useContext(ThemeContext);

  function handleAdd(title) {
    dispatch({ type: 'add', id: crypto.randomUUID(), title });
  }

  function handleToggle(id) {
    dispatch({ type: 'toggle', id });
  }

  function handleDelete(id) {
    dispatch({ type: 'delete', id });
  }

  function handleUndo() {
    dispatch({ type: 'undo' });
  }

  return (
    <main className={isDark ? 'dark' : ''}>
      <h1>タスク管理</h1>
      <div className="toolbar">
        <button type="button" onClick={() => setIsDark((prev) => !prev)}>
          {isDark ? 'ライトモードにする' : 'ダークモードにする'}
        </button>
        <button
          type="button"
          onClick={handleUndo}
          disabled={state.history.length === 0}
        >
          元に戻す
        </button>
      </div>
      <TaskForm onAdd={handleAdd} />
      <TaskList
        tasks={state.tasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </main>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
