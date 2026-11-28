import { useEffect, useState } from "react";
import type { Training } from "../types";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { getAllTrainings } from "../ptapi";




function TrainingList(){
    const [trainings, setTrainings]=useState <Training[]>([]);

    const columns: GridColDef[]=[
    {field: 'date', headerName: 'Date', flex: 1 },
    { field: 'duration',  headerName: 'Duration', flex: 1 },
    { field: 'activity',  headerName: 'Activity',flex:1.5 },
    ]

    const getTrainings = () => {
        getAllTrainings()
        .then(data=>setTrainings(data))
        .catch(err=> console.error(err))
    }
    useEffect(()=>{
        getTrainings();
    }, [])
    
    return(
        <>
        <div style={{flex:1, height: 550, marginTop: 10}}>
            <DataGrid
            rows={trainings || []}
            columns={columns}
            getRowId={(row) => row._links.self.href}
            />
        </div>
        </>
    )
}
export default TrainingList;
