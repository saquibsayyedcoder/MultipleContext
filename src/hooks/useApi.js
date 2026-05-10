import { useContext } from "react"
import { ApiContext } from "../Contexts/ApiContext"




export const useApi = () => {
    const context = useContext(ApiContext);
    if(!context) {
        throw new Error (`useApi must be used with in ApiProvider`);
    }
    return context;

};
