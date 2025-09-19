import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Category } from "../entities";


const useCategories = () => useQuery({
    queryKey:["categories"],
    queryFn:()=>axios.get<Category[]>("/categories").then(res=>res.data),
    staleTime: 1000 * 60 * 5,
})
export default useCategories
