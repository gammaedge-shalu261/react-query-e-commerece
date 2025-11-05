// import { useQuery } from "@tanstack/react-query"
// import { getProducts } from "../api/Product"

// export const useProducts = () => {
//     return useQuery({
//         queryKey: ['products'],
//         queryFn: getProducts
//     })
// }

import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../api/Product"

export const useProducts = (page,category) => {
    return useQuery({
        queryKey: ['products', page, category],
        queryFn: () => getProducts(page, category), 
        keepPreviousData: true, 
    })
}