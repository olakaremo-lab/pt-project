import { useEffect, useState } from "react";
import type { Customer } from "../types";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { deleteCustomer, getAllCustomers } from "../ptapi";
import AddCustomer from "./AddCustomer";
import { IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import UpdateCustomers from "./UpdateCustomers";

function CustomerList(){
    const [customers, setCustomers]=useState <Customer[]>([]);

    const columns: GridColDef[]=[
    {field: 'firstname', headerName: 'Firstname', flex: 1 },
    { field: 'lastname',  headerName: 'Lastname', flex: 1 },
    { field: 'streetaddress',  headerName: 'Streetaddress',flex:1.5 },
    { field: 'city', headerName: 'City', flex: 1 },
    { field: 'email',  headerName: 'Email', flex: 2.5 },
    { field: 'postcode',  headerName: 'postcode', flex: 1 },
    { field: 'phone', headerName: 'Phone', flex: 1.5 },
    { field: '_links.self.href', headerName: 'Delete',
    renderCell:(params)=>
        <IconButton onClick={()=>handleDelete(params.row._links.self.href)}>
            <DeleteIcon color="error"/>
        </IconButton>
     },
    { field: '', headerName: 'Edit',
        renderCell:(params)=>
            <UpdateCustomers getCustomers={getCustomers} customerdata={params.row}/>
        
    }
    ]

    const getCustomers = () => {
        getAllCustomers()
        .then(data=>setCustomers(data))
        .catch(err => console.error(err))
    }

    useEffect(()=>{
        getCustomers();
    }, [])
    
    
    const handleDelete=(url: string)=>{
          if(window.confirm("Deleting customer also deletes their trainings!")){
            deleteCustomer(url)
            .then(()=>{
                getCustomers();
            })
        }
    }

    return(
        <>
        <AddCustomer getCustomer={getCustomers}/> 
        <div style={{flex:1, height: 550, marginTop: 10}}>
            <DataGrid
            rows={customers || []}
            columns={columns}
            getRowId={(row) => row._links.self.href}

            //tyylihommelit listan otsikkoon
            sx={{
            '& .MuiDataGrid-columnHeader': {
                backgroundColor: '#dde3f9',
            },
            '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 'bold',
            }
            }}

            />

        </div>
        </>
    )
}
export default CustomerList;
