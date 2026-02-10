import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
//icons 
import CheckIcon from '@mui/icons-material/Check';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import IconButton from '@mui/material/IconButton';
import { useContext, useState } from 'react';
import { TodosContext } from "../contexts/todosContext";

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';


import TextField from '@mui/material/TextField';



export default function Todo({todo, handleCheck}) {

    const[showUpdateDialog,setshowUpdateDialog] = useState(false);
    const[showDeleteDialog,setshowDeleteDialog] = useState(false);
    const[updatedTodo,setupdatedTodo] = useState({title:todo.title, details:todo.details    });
    const{todos,setTodos} = useContext(TodosContext);

    function handleDeleteClick(){
        setshowDeleteDialog(true);
    }
    function handleUpdateClick(){
        setshowUpdateDialog(true);
    }
    function handleDeleteClose(){
        setshowDeleteDialog(false);
    }
    function handleUpdateClose(){
        setshowUpdateDialog(false);
    }
    function handleDeleteConfirm (){
        const updatedTodos = todos.filter((t) =>{
            return t.id !== todo.id;
        });
        setTodos(updatedTodos);
        localStorage.setItem("todos",JSON.stringify(updatedTodos));
    }
    function handleUpdateConfirm (){
            const UpdatedTodos = todos.map((t)=>{
            if(t.id === todo.id ){
                return{...t,title:updatedTodo.title, details:updatedTodo.details}
            }else{
            
            return t;
            }
        });
        setTodos(UpdatedTodos);
        setshowUpdateDialog(false);
    }
    function handleCheckClick(){
        const UpdatedTodos = todos.map((t)=>{
            if(t.id === todo.id ){
                t.isCompleted = !t.isCompleted 
            }
            return t;
        });
        setTodos(UpdatedTodos);
        localStorage.setItem("todos",JSON.stringify(UpdatedTodos));
    }
    return ( 
        <>
        {/* delete dialog */}
        <Dialog
        style={{direction:"rtl"}}
        onClose={handleDeleteClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
    >
        <DialogTitle id="alert-dialog-title">
            هل انت متاكد من حذف المهمه؟
        </DialogTitle>
        <DialogContent>
            <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع من الحذف بعد إتمامه
            </DialogContentText>
        </DialogContent>
        <DialogActions>
            <Button  onClick={handleDeleteClose}>إغلاق</Button>
            <Button  autoFocus onClick={handleDeleteConfirm}>
            تاكيد الحذف
            </Button>
        </DialogActions>
        </Dialog>
        {/*  end of delete dialog */}
        {/* update dialog */}
        <Dialog
        style={{direction:"rtl"}}
        onClose={handleUpdateClose}
        open={showUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
    >
        <DialogTitle id="alert-dialog-title">
تعديل المهمه        </DialogTitle>
        <DialogContent>
    <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="عنوان المهمه"
            value={updatedTodo.title}
            onChange={(e)=>{
                setupdatedTodo({...updatedTodo,title: e.target.value});

            }}
            fullWidth
            variant="standard"
            /> 
    <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="التفاصيل "
            value={updatedTodo.details}
            onChange={(e)=>{
                setupdatedTodo({...updatedTodo, details: e.target.value});

            }}
            fullWidth
            variant="standard"
            /> 
        </DialogContent>
        <DialogActions>
            <Button  onClick={handleUpdateClose}>إغلاق</Button>
            <Button  autoFocus onClick={handleUpdateConfirm}>
            تاكيد التحديث
            </Button>
        </DialogActions>
        </Dialog>
        {/*  end of update dialog */}
        <Card 
        className="todoCard"

        sx={{ marginTop:10 ,minWidth: 275 , background:"#283593", color:"white" }}>
            <CardContent>
                <Grid container spacing={2}>
                <Grid size={8}>
                            <Typography variant="h5"  sx={{textAlign:"right", textDecoration:todo.isCompleted ? "line-through": "none"}}> 
                                    {todo.title}   </Typography>
                            <Typography variant="h6"  sx={{textAlign:"right"}}> 
                                    {todo.details} </Typography>
                    </Grid>
                <Grid
                    size={4} 
                    display="flex" 
                    justifyContent="space-around"
                    alignItems="center"
                        >

                    <IconButton
                    onClick={ ()=> {
                        handleCheckClick()
                    }}
                    className="iconButton"
                    aria-label="check"
                    sx={{color: todo.isCompleted ?  "white":"#8bc34a", 
                        background: todo.isCompleted ? "#8bc34a" : "white", 
                        border:"solid  8bc34a  3px"}}>
                        <CheckIcon />
                    </IconButton>



                    <IconButton 
                    onClick={handleUpdateClick}
                    className="iconButton"
                    aria-label="check"
                    sx={{color:"#1769aa", 
                        background:"white", 
                        border:"solid  1769aa  3px"}}>
                        <EditOutlinedIcon />
                    </IconButton>



                    <IconButton 
                    onClick={handleDeleteClick}
                    className="iconButton"
                    aria-label="check"
                    sx={{color:"#b23c17", 
                        background:"white", 
                        border:"solid  b23c17  3px"}}>
                        <DeleteOutlinedIcon />
                    </IconButton>
                </Grid>
                </Grid> 
            </CardContent>

            </Card>
        </>
    ); 
}