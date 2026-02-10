import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {TodosContext} from"../contexts/todosContext"
import { useState, useContext,  useEffect } from 'react';

import { v4 as uuidv4 } from 'uuid';
// todeos
import Todo from './Todo';

export default function TodoList() {
    const {todos , setTodos} = useContext (TodosContext);
    const[titleInput, setTitleInput]= useState("")
    const[displayTodosType, setdisplayTodosType]= useState("all")
    
// filteration arrays 
const completedTodos  = todos.filter((t)=> {
    return t.isCompleted
});
const notcompletedTodos  = todos.filter((t)=> {
    return !t.isCompleted
});
let todosTobeRender = todos

if(displayTodosType === "completed"){
    todosTobeRender = completedTodos

}else if(displayTodosType === "non-completed"){
    todosTobeRender = notcompletedTodos
}else{
    todosTobeRender = todos
}

    const todosJsx = todosTobeRender.map((t)=>{
        return<Todo key={t.id} todo={t}/>;
    });

    function changeDisplayType(e){
        setdisplayTodosType(e.target.value);
    }
    //use effect
    useEffect(() =>{
    const storageTodos = JSON.parse(localStorage.getItem("todos"))?? [];
    setTodos(storageTodos);
    }, [ ]);
    function handleAddClick(){
        const newTodo={
            id:uuidv4(),                      
            title:titleInput,
            datails:"",
            isCompleted:false
            
        };  
        const updatedTodos = [...todos, newTodo]; 
        setTodos(updatedTodos);
        localStorage.setItem("todos",JSON.stringify(updatedTodos));
        setTitleInput("");
    }         
    
    return (

        <Container maxWidth="sm">
            <Card variant="outlined" sx={{ minWidth: 275 }} style={{ maxHeight:"80vh" ,overflow:"scroll"}}>
            <CardContent>
                <Typography variant="h2" > مهامي   </Typography>
                <Divider/>

                {/* filter button */}
        <ToggleButtonGroup
        style={{direction:"ltr" , marginTop:"30px"}}
        value={displayTodosType}
        onChange={changeDisplayType}
        exclusive
        aria-label="Platform">
                <ToggleButton value="non-completed">غير المنجز</ToggleButton>
                <ToggleButton value="completed">المنجز</ToggleButton>
                <ToggleButton value="all">الكل</ToggleButton>

        </ToggleButtonGroup>
                {/*  end of filter button */}
                {/* all todos */}
                {todosJsx}
                {/*  end of all todos */}
                {/*  input & add button */}
                <Grid container spacing={2}>
                    <Grid
                    size={8} 
                    display="flex" 
                    justifyContent="space-around"
                    alignItems="center"
                    
                        >
                            <TextField
                            value={titleInput}
                            onChange={(e)=>{
                                setTitleInput(e.target.value);
                            }}
                            style={{width:"100%  " ,marginTop:"20px"}}
                                id="outlined-basic" label="عنوان المهمه" variant="outlined" />
                        </Grid>
                    <Grid
                    size={4} 
                    display="flex" 
                    justifyContent="space-around"
                    alignItems="center"
                        >
                        <Button
                            onClick={()=>{
                                handleAddClick();
                            }}
                            disabled={titleInput.length === 0}
                            variant="contained"
                            style={{ marginTop:"20px",width:"100%",height:"70%"}}>إضافة</Button>  
                        </Grid>

                </Grid>


                {/*  end of input & add button */}
            </CardContent>

            </Card>
        </Container>

    );
}
