import { useState } from "react";
import CustomerList from "./CustomerList";
import type { CustomerForm } from "../types";
import { addCustomer } from "../ptapi";
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import Customerform from "./CustomerForm";

type AddCustomerProps={
    getCustomer: () => void;
};

function AddCustomer({getCustomer}: AddCustomerProps){
    const [customer, setCustomer]=useState<CustomerForm>({
        firstname:'',
        lastname:'',
        streetaddress:'',
        postcode:'',
        city:'',
        email:'',
        phone:''
    });

    const [open, setOpen]=useState(false);

    const handleClickOpen = () =>{
        setOpen(true);
    }
    const handleClose = () =>{
        setOpen(false);
    }
    const handleSubmit = () => {
        addCustomer(customer)
        .then(() => getCustomer())
        .catch(err => console.error(err))
        handleClose();
    };
    return(
        <>
        <Button onClick={handleClickOpen}>Add customer</Button>
        <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New Customer</DialogTitle>

        <Customerform customer={customer} setCustomer={setCustomer} />
        <DialogActions>

          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Save</Button>

        </DialogActions>
      </Dialog>

        </>
    )


}
export default AddCustomer
