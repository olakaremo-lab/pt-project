import { useEffect, useState } from "react";
import { type TrainingWithCustomer } from "../types";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { deleteTraining, getCustomerTrainings} from "../ptapi";
import { IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import AddTraining from "./AddTraining";


function TrainingList(){
    const [trainings, setTrainings]=useState <TrainingWithCustomer[]>([]);

    const columns: GridColDef[]=[
    {field: 'date', headerName: 'Date', flex: 1.5,
        valueFormatter:(value)=>
            new Date(value).toLocaleDateString('fi-Fi')
     },
    { field: 'duration',  headerName: 'Duration', flex: 1,
        renderCell:(params)=>`${params.value} min`
     },

    { field: 'activity',  headerName: 'Activity',flex:1.5 },
    { field: 'customer',  headerName: 'Customer',flex:2,
        valueGetter:(value, row) =>{
        if (row.customer){
            return row.customer.firstname+" "+row.customer.lastname;
        }
        else{
            return "no customer";
        }
        }   
    },
    { field: '',  headerName: 'delete', flex: 1,
        renderCell:(params) =>
            <IconButton onClick={()=>handleDelete(params.row.id)}>
                <DeleteIcon color="error"/>
            </IconButton>
    
    }
    ]

    const getTrainings = () => {
        getCustomerTrainings()
        .then(data=>setTrainings(data))
        .catch(err=> console.error(err))
    }
    
    const handleDelete=(id: number)=>{
            if(window.confirm("Deleting customer also deletes their trainings!")){
            const url =import.meta.env.VITE_API_URL + "trainings/"+id;
            deleteTraining(url)
            .then(()=>{
                getTrainings();
            })
        }
    }

    useEffect(()=>{
        getTrainings();
    }, [])

    return(
        <>
         <AddTraining getTraining={getTrainings}/>
        <div style={{flex:1, height: 550, marginTop: 10}}>
            <DataGrid
            rows={trainings || []}
            columns={columns}
            getRowId={(row) => row.id}
            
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
export default TrainingList;
