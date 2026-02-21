import axios from "axios"



const baseURL = "http://localhost:4000"
const register = async ({name, email, password, contact, dob}) =>{
    try{
        const response = await axios.post(baseURL+"/auth/register",{name, email, password, contact, dob})
        const message =  response.data;
        return message;

    }catch(error) {
        console.log(error);
        
    }
}

const login = async ({username, password,}) =>{
    try{
        const response = await axios.post(baseURL+"/auth/login",{username, password,})
        const message =  response.data;
        return message;

    }catch(error) {
        console.log(error);
        
    }
}

const getAllUsers = async () =>{
    try{
        const response = await axios.get(baseURL+"/user")
        const docs =  response.data;
        return docs;

    }catch(error) {
        console.log(error);
        
    }
}


export { register, login, getAllUsers  };