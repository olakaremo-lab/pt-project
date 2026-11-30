import { useState } from "react";
import type { Customer, CustomerForm } from "../types";
import { Dialog, IconButton, Button } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import Customerform from "./CustomerForm";


type UpdateCustomersProps={
    getCustomers: () => void;
    customerdata: Customer;
} 

export function UpdateCustomers(props: UpdateCustomersProps){
    const [customer, setCustomer]=useState<CustomerForm>({
        firstname:'',
        lastname: '',
        streetaddress: '',
        postcode: '',
        city: '',
        email: '',
        phone: ''
    })

    const [open, setOpen]=useState(false);
    const handleClickOpen = () =>{
        setOpen(true)
        setCustomer({
            firstname: props.customerdata.firstname,
            lastname: props.customerdata.lastname,
            streetaddress: props.customerdata.streetaddress,
            postcode: props.customerdata.postcode,
            city: props.customerdata.city,
            email: props.customerdata.email,
            phone: props.customerdata.phone
        });
    }
    const handleClickClose=()=>
        setOpen(false);

    const handlesubmit = () =>{
        fetch(props.customerdata._links.self.href, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(customer)
        })
        .then(response => {
        if (!response.ok)
            throw new Error("Error when updating a customer");

            return response.json();
            })

        .then(() => props.getCustomers())
        .catch(err => console.error(err))
        handleClickClose();
        };

    
        return (
            <>
            <IconButton onClick={handleClickOpen}>
                <EditIcon />
            </IconButton>
            
           <Dialog open={open} onClose={handleClickClose}>
                <DialogTitle>Update customer</DialogTitle>
                <Customerform customer={customer} setCustomer={setCustomer}/>
                <DialogActions>
                    <Button onClick={handleClickClose}>Cancel</Button>
                    <Button onClick={handlesubmit}>Save</Button>
                </DialogActions>
            </Dialog> 

            </>
        )
    
    }
export default UpdateCustomers