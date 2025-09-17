import React, { ReactNode, useState } from 'react'
import en from './data/en'
import fa from './data/fa'
import { LanguageContext } from './languageContext'

interface Props{
  initialLanguage:"en"|"fa"
  children:ReactNode
}

type Language="en"|"fa"

const LanguageProvider = ({initialLanguage,children}:Props) => {
  const [currentLanguage,setCurruntLanguage]=useState<Language>(initialLanguage)
  const changeLanguage=(language:Language)=>setCurruntLanguage(language)
  const getLabel=(labelId:string)=>{
    const labels=currentLanguage==="en" ? en :fa
    const label=labels[labelId as keyof typeof labels]
     if (!label) throw new Error(`LabelID ${labelId} not found in ${currentLanguage}`)
            return label
  }
  return (
    <LanguageContext.Provider value={{currentLanguage,changeLanguage,getLabel}}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider