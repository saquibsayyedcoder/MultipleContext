import { useContext } from "react"
import { AuthContext } from "../Contexts/AuthContext";


export const useAuth = () => {
    const context =  useContext(AuthContext) ;
    if(!context) {
        throw new Error("useauth must be used with in AuthProvider");
    }
    return context;
};