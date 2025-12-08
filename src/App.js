import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import axios from 'axios';
import {LoaderCircle} from "lucide-react"

function App() {

  const [textInput, setTextInput] = useState("")
  const [selectValue, setSelectValue] = useState("") 
  const [result, setResult] =  useState("")
  const [loading, setLoading] = useState(false)

  const handleTextTranslation = async ( )=> {
    setLoading(true)
    try {
      const options = {
  method: 'POST',
  url: 'https://google-translator9.p.rapidapi.com/v2',
  headers: {
    'x-rapidapi-key': '67ccd4fd37msh5c6f6d0dd4c552fp150dacjsn3d404c186605',
    'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    q: `${textInput}`,
    source: 'en',
    target: `${selectValue}`,
    format: 'text'
  }
};
      const response = await axios.request(options)
      setLoading(false)
      console.log(response?.data?.data?.translations?.[Number(0)]?.translatedText)
      setResult(response?.data?.data?.translations?.[Number(0)]?.translatedText)
    } catch (error) {
      setLoading(false)
      console.log(error?.data)
    }
  }
console.log(textInput)
console.log(selectValue)
  
  return (
    <div className="h-screen w-screen bg-slate-200 flex items-center justify-center">
      <div className='bg-slate-300 w-[70%]'>
        <div className='flex items-center justify-center flex-col gap-y-5 text-3xl font-bold py-3'>
          <h1>Text Translator</h1>

          <div className='flex items-center justify-center flex-col gap-y-5'>
            <textarea name='input-text' placeholder='Type here to translate...' className='bg-white h-30 w-[400px] border border-slate-800 outline-none
          rounded-lg text-lg text-center py-5' onChange={(e) => setTextInput(e.target.value)} />
            <textarea name='input-text' className='bg-white h-30 w-[400px] border border-slate-800 outline-none 
          rounded-lg text-lg text-center py-5' value={result} readOnly/>
          </div>

          <div className='flex items-center justify-center flex-row gap-2 text-lg font-normal'>
            <label htmlFor='options'>Translate into: </label>
            <select name='value' className='bg-white rounded-sm border border-slate-800 outline-none cursor-pointer
             text-sm' onChange={(e) => setSelectValue(e.target.value)}>
              <option value="select">Select</option>
              <option value="hi">Hindi</option>
              <option value="mr">Marathi</option>
              <option value="ur">Urdu</option>
              <option value="pa">Punjabi</option>
              <option value="gu">Gujrati</option>
            </select>
          </div>
          <div className='py-6'>
            <button className='bg-green-800 hover:bg-green-700 text-lg text-white font-normal w-[400px] rounded-lg py-1 
            cursor-pointer flex items-center justify-center' onClick={handleTextTranslation}>
              {
                loading ? (<LoaderCircle className='animate-spin'/>) : "Translate"
              }
              </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
