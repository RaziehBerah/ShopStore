import { createContext } from "react"

type LanguageContextType={
   currentLanguage:"en" | "fa"
    changeLanguage:(language:"en"|"fa")=>void
    getLabel:(labelId:string)=>string
}

export const LanguageContext=createContext<LanguageContextType | undefined>(undefined)




