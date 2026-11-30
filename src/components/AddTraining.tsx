import { useEffect, useState } from "react";
import { type Customer, type TrainingForm } from "../types";
import { addTraining, getAllCustomers } from "../ptapi";
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';

import TrainingFormComponent from "./TrainingFormComponent";


type AddTrainingProps={
    getTraining: () => void;
};

function AddTraining({getTraining}: AddTrainingProps){
    const [training, setTraining]=useState<TrainingForm>({
        date:'',
        duration:Number(''),
        activity:'',
        customer:''
    });

    const [open, setOpen]=useState(false);

    const [customers, setCustomers]=useState<Customer[]>([]);

    useEffect(() => {
        getAllCustomers()
            .then(data=>setCustomers(data))
            .catch(err=>console.error(err));
    },[])

    const handleClickOpen = () =>{
        setOpen(true);
    }
    const handleClose = () =>{
        setOpen(false);
    }
    const handleSubmit = () => {
        addTraining(training)
        .then(() => getTraining())
        .catch(err => console.error(err))
        handleClose();
    };
    return(
        <>
        <Button variant="outlined" onClick={handleClickOpen}>Add training</Button>
        <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New training</DialogTitle>

        <TrainingFormComponent training={training} setTraining={setTraining} customers={customers} />
        <DialogActions>

          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Save</Button>

        </DialogActions>
      </Dialog>

        </>
    )


}
export default AddTraining
