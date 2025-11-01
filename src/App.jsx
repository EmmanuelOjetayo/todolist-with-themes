import SignUp from './SignUp'
import TodoList from "./todoList.jsx"
import DigitalClock from './digitalClock.jsx'
import ThemeChanger from './themeChanger.jsx'
import './App.css'

function App() {

  return (
    <div className="app-container">
      <DigitalClock/>
      <ThemeChanger/>
      <TodoList/>
    </div>
  )
}

export default App
