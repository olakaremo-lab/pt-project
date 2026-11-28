export function getAllCustomers(){
    return fetch(import.meta.env.VITE_API_URL+"customers")
        .then(response=>{
            if(!response.ok)
                throw new Error();

        return response.json();
        })
        .then(data => data._embedded.customers);
    }

export function getAllTrainings(){
    return fetch(import.meta.env.VITE_API_URL+ "trainings")
    .then(response=>{
            if(!response.ok)
                throw new Error();

        return response.json();
        })
        .then(data => data._embedded.trainings);
  
    }

