import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Product } from '../entities'

const useProducts = () => useQuery({
queryKey:["products"],
queryFn:()=>axios.get<Product[]>("/products").then(res=>res.data),
staleTime: 1000 * 60 * 5,
})

export default useProducts