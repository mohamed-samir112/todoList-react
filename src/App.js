import './App.css';
import TodoList from './components/TodoList';
import { createTheme,ThemeProvider }from "@mui/material/styles";
import{ TodosContext } from "./contexts/todosContext"
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';

const theme = createTheme({
  typography:{
    danger:"#e53e3e",
  }
});
const initialTodos=[
    {
        id: uuidv4(),
        title: " الاولي",
        details: "hghjgghgj",
        isCompleted: false
    },
    {
        id: uuidv4(),
        title: " الاولي",
        details: "hghjgghgj",
        isCompleted: false
    }, 
    {
        id: uuidv4(),
        title: " الاولي",
        details: "hghjgghgj",
        isCompleted: false
    },
];
function App() {

    const[todos, setTodos]= useState(initialTodos)
return (
    <ThemeProvider theme={theme}>
    <div className="App" style={{
        background:"#191b1f",display:"flex", alignItems:"center" , justifyContent:"center" , height:"100%", direction:"rtl"}}>
        <TodosContext.Provider  value={{todos , setTodos}}>
        <TodoList/>
        </TodosContext.Provider>
    </div>
    </ThemeProvider>
); 
        }

export default App;
