import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Product } from '../entities'

const useProduct = (id:number) => useQuery({
queryKey:["products",id],
queryFn:()=>axios.get<Product>(`/products/${id}`).then(res=>res.data),
staleTime: 1000 * 60 * 5,
})

export default useProduct