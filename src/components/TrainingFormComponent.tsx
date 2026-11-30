import { DialogContent, FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import type { Customer, TrainingForm } from "../types"

import TextField from "@mui/material/TextField";

type TrainingFormProps = {
    training: TrainingForm
    setTraining: React.Dispatch<React.SetStateAction<TrainingForm>>;
    customers: Customer[];
} 

function TrainingFormComponent({ training, setTraining, customers }: TrainingFormProps ){

    return(
        <DialogContent>

            <TextField
            required
            type="date"
            value={training.date}
            label="date"
            onChange={e=>setTraining({...training, date: e.target.value})}
            />

            <TextField
            required
            value={training.duration}
            label="duration"
            onChange={e=>setTraining({...training, duration: Number(e.target.value)})}
            />
       
            <TextField
            required
            label="streetaddress"
            value={training.activity}
            onChange={e=>setTraining({...training, activity: e.target.value})}
            />
            

            <FormControl fullWidth margin="normal" required>
                <InputLabel>Customer</InputLabel>

                <Select
                    value={training.customer}
                    label="Customer"
                    onChange={e => setTraining({ ...training, customer: e.target.value })}
                >
                    {customers.map(customer => (
                        <MenuItem
                            key={customer._links.self.href}
                            value={customer._links.self.href}
                        >
                            {customer.firstname} {customer.lastname}
                        </MenuItem>
                    ))}


                </Select>
            </FormControl>

        </DialogContent>
        

    )

}


export default TrainingFormComponent

