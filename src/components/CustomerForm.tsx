import { DialogContent } from "@mui/material";
import type { CustomerForm } from "../types"

import TextField from "@mui/material/TextField";

type CustomerFormProps = {
    customer: CustomerForm
    setCustomer: React.Dispatch<React.SetStateAction<CustomerForm>>;
} 

function Customerform({ customer, setCustomer }: CustomerFormProps ){

    return(
        <DialogContent>

            <TextField
            required
            value={customer.firstname}
            label="firstname"
            onChange={e=>setCustomer({...customer, firstname: e.target.value})}
            />

            <TextField
            required
            value={customer.lastname}
            label="lastname"
            onChange={e=>setCustomer({...customer, lastname: e.target.value})}
            />
       
            <TextField
            required
            label="streetaddress"
            value={customer.streetaddress}
            onChange={e=>setCustomer({...customer, streetaddress: e.target.value})}
            />

    
            <TextField
            required
            value={customer.postcode}
            label="postcode"
            onChange={e=>setCustomer({...customer, postcode: e.target.value})}
            />

            <TextField
            required
            value={customer.city}
            label="city"
            onChange={e=>setCustomer({...customer, city: e.target.value})}
            />

            <TextField
            required
            value={customer.email}
            label="email"
            onChange={e=>setCustomer({...customer, email: e.target.value})}
            />

            <TextField
            required
            value={customer.phone}
            label="phone"
            onChange={e=>setCustomer({...customer, phone: e.target.value})}
            />
        

        </DialogContent>
        

    )

}


export default Customerform

