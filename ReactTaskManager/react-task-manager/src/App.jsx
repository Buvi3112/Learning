import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

const totalTasks = 10;
const pendingTasks = 4;
const completedTasks = 6;

function App() {
  return (
    <div>
      <Header/>
      <Dashboard
        totalTasks={totalTasks}
        pendingTasks={pendingTasks}
        completedTasks={completedTasks}
      />
    </div>
  );
}

export default App;