import { useEffect, useState } from "react";
import type { Customer } from "../types";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { getAllCustomers } from "../ptapi";
import AddCustomer from "./AddCustomer";

function CustomerList(){
    const [customers, setCustomers]=useState <Customer[]>([]);

    const columns: GridColDef[]=[
    {field: 'firstname', headerName: 'Firstname', flex: 1 },
    { field: 'lastname',  headerName: 'Lastname', flex: 1 },
    { field: 'streetaddress',  headerName: 'Streetaddress',flex:1.5 },
    { field: 'city', headerName: 'City', flex: 1 },
    { field: 'email',  headerName: 'Email', flex: 1.5 },
    { field: 'postcode',  headerName: 'postcode', flex: 1 },
    { field: 'phone', headerName: 'Phone', flex: 1 },
    { field: '_links.self.href', headerName: '', flex: 1 }
    ]

    const getCustomers = () => {
        getAllCustomers()
        .then(data=>setCustomers(data))
        .catch(err => console.error(err))
    }

    useEffect(()=>{
        getCustomers();
    }, [])
    
    return(
        <>
        <AddCustomer getCustomer={getCustomers}/> 
        <div style={{flex:1, height: 550, marginTop: 10}}>
            <DataGrid
            rows={customers || []}
            columns={columns}
            getRowId={(row) => row._links.self.href}
            />
        </div>
        </>
    )
}
export default CustomerList;
