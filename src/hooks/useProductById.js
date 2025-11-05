import { use } from "react"
import { getProductById } from "../api/Product"
import { useQuery } from "@tanstack/react-query"

export const useProductById = (id) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => getProductById(id)
    })
}