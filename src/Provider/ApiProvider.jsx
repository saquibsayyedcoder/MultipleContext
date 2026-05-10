import { useCallback, useState } from "react"
import { ApiContext } from "../Contexts/ApiContext";



export const ApiProvider = ({ children}) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    //Base api url
    const BASE_API =  'https://jsonplaceholder.typicode.com';

    //Generic fetch function
    const fetchData = useCallback( async (endpoint, options = {}) => {
        setLoading(true);
        setError(null)

        try {
            const response = await fetch(`${BASE_API}${endpoint}`, {
                headers: {
                    'Content-Type' : 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            if(!response.ok) {
                throw new Error(`HTTP error! status:${response.status}`)
            }
            const data = await response.json();
            return { success: true, data};
            
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    // Specific API emthods
    const getProducts = useCallback(() => {
        return fetchData ('/posts'); //using posts or products

    }, [fetchData]);

    const getProductById = useCallback((id) => {
        return fetchData(`/posts/${id}`);
    }, [fetchData]);

    const getUsers = useCallback(() => {
        return fetchData('/users');
    }, [fetchData]);
     
    const createPost = useCallback((postData) => {
        return fetchData('/posts', {
            method: "POST",
            body: JSON.stringify(postData)
        });
    }, [fetchData]);

    const value = {
        loading, 
        error,
        getProducts,
        getProductById,
        getUsers,
        createPost,
        fetchData
    };

    return (
        <ApiContext.Provider value={value}>
            {children}
        </ApiContext.Provider>
    )

}