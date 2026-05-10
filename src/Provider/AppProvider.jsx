import { AuthProvider } from "./AuthProvider"
import { ThemeProvider } from "./ThemeProvider"
import {ApiProvider} from "./ApiProvider";
import { CartProvider } from "./CartProvider";



export const AppProvider = ({children}) => {
    return (
       <ThemeProvider>
        <AuthProvider>
            <ApiProvider>
                <CartProvider>
                    {children}
                </CartProvider>
            </ApiProvider>
        </AuthProvider>
       </ThemeProvider>
    )
}