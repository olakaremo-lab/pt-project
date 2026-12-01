import type { CustomerForm, TrainingForm } from "./types";

//Customer fetchit:

export function getAllCustomers(){
    return fetch(import.meta.env.VITE_API_URL+"customers")
        .then(response=>{
            if(!response.ok)
                throw new Error();

        return response.json();
        })
        .then(data => data._embedded.customers);
    }

export function addCustomer(customer: CustomerForm) {
    return fetch(import.meta.env.VITE_API_URL + "customers", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customer)
    })
    .then(response => {
      if (!response.ok)
        throw new Error("Error when adding a new customer");

      return response.json();
    })
}

export function deleteCustomer(url: string){
    return fetch(url,
    {method: 'delete'})
    .then(response=>{
        if (!response.ok)
            throw new Error("Error when deleting a customer")
    return response.json();
    })
}

    //Training fetchit:

export function getAllTrainings(){
    return fetch(import.meta.env.VITE_API_URL+ "trainings")
    .then(response=>{
            if(!response.ok)
                throw new Error();

        return response.json();
        })
        .then(data => data._embedded.trainings);
    }

export function getCustomerTrainings(){
    return fetch(import.meta.env.VITE_API_URL+"gettrainings")
     .then(response=>{
            if(!response.ok)
                throw new Error();

        return response.json();
        })
    }

export function addTraining(training: TrainingForm) {
    return fetch(import.meta.env.VITE_API_URL + "trainings", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(training)
    })
    .then(response => {
      if (!response.ok)
        throw new Error("Error when adding a new training")
      
      return response.json();
    })
}

export function deleteTraining(url:string){
    return fetch(url,
    {method: 'delete'})
    .then(response=>{
        if (!response.ok)
            throw new Error("Error when deleting a training")
    })
}
