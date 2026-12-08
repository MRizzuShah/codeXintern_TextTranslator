
import './App.css';
import { useState } from 'react';
import axios from 'axios';
import { LoaderCircle } from "lucide-react";

function App() {

  const [textInput, setTextInput] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("");
  const [selectValue, setSelectValue] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  
const handleTextTranslation = async () => {
  setErrorMessage("");

  if (!textInput.trim()) {
    setErrorMessage("Please enter some text to translate.");
    return;
  }

  if (!sourceLanguage || !selectValue) {
    setErrorMessage("Please select both languages.");
    return;
  }

  if (sourceLanguage === selectValue) {
    setErrorMessage("Please select two different languages.");
    return;
  }

  setLoading(true);

  try {
    const options = {
      method: "POST",
      url: "https://google-translator9.p.rapidapi.com/v2",
      headers: {
        "x-rapidapi-key": process.env.REACT_APP_RAPIDAPI_KEY,
        "x-rapidapi-host": "google-translator9.p.rapidapi.com",
        "Content-Type": "application/json"
      },
      data: {
        q: textInput,
        source: sourceLanguage,
        target: selectValue,
        format: "text"
      }
    };

    const response = await axios.request(options);

    const translatedText =
      response?.data?.data?.translations?.[0]?.translatedText;

    if (!translatedText) {
      throw new Error("Translation could not be generated.");
    }

    setResult(translatedText);

  } catch (error) {

    setErrorMessage(
      "Translation failed. Please check your API configuration."
    );

  }
  
  finally {
    setLoading(false);
  }

};


  return (

    <div className="min-h-screen w-full flex items-center justify-center py-3">

      <div className='flex items-center justify-center w-full'>

        <div className='bg-slate-100 w-[90%] rounded-lg flex items-center justify-center flex-col gap-y-5 text-3xl font-bold'>

          <h1 className='bg-purple-900 text-white w-full flex items-center justify-center rounded-t-lg p-3'>
            Text Translator
          </h1>

          <div className='flex items-center justify-center flex-col py-3'>

            <h3 className='text-xl'>
              Break the language barrier
            </h3>

            <p className='text-sm text-gray-500'>
              Enter your text and translate it into your preferred language
            </p>

          </div>

          {/* Language Selection */}

          <div className='flex flex-col md:flex-row w-[90%] gap-y-3 md:gap-x-5 items-center'>

            <label className='text-base whitespace-nowrap'>
              From language
            </label>

            <select
              className='bg-white rounded-lg border border-slate-800 outline-none cursor-pointer text-base w-full p-2'
              value={sourceLanguage}
              onChange={(e) => setSourceLanguage(e.target.value)}
            >

              <option value="">Select</option>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="mr">Marathi</option>
              <option value="ur">Urdu</option>
              <option value="pa">Punjabi</option>
              <option value="gu">Gujarati</option>

            </select>

            <label className='text-base whitespace-nowrap'>
              To language
            </label>

            <select
              className='bg-white rounded-lg border border-slate-800 outline-none cursor-pointer text-base w-full p-2'
              value={selectValue}
              onChange={(e) => setSelectValue(e.target.value)}
            >

              <option value="">Select</option>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="mr">Marathi</option>
              <option value="ur">Urdu</option>
              <option value="pa">Punjabi</option>
              <option value="gu">Gujarati</option>

            </select>

          </div>

          {/* Input Text */}

          <div className='bg-slate-200 w-[90%] p-3 rounded-lg'>

            <label className='text-xl'>
              Enter Your Text
            </label>

            <textarea
              className='bg-white h-30 w-full border border-slate-800 outline-none rounded-lg text-base text-center py-5'
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder='Type or paste here to translate...'
            />

          </div>

          {/* Translated Text */}

          <div className='bg-slate-200 w-[90%] p-3 rounded-lg'>

            <label className='text-xl'>
              Translated Text
            </label>

            <textarea
              className='bg-white h-30 w-full border border-slate-800 outline-none rounded-lg text-base text-center py-5'
              value={result}
              readOnly
              placeholder='Your translated text will appear here...'
            />

          </div>

          {/* Error Message */}

          {errorMessage && (
            <p className='text-red-600 text-sm font-normal'>
              {errorMessage}
            </p>
          )}

          {/* Translate Button */}

          <div className='py-6 w-[90%]'>

            <button
              className='bg-green-800 hover:bg-green-700 text-lg text-white font-normal w-full rounded-lg py-2 cursor-pointer flex items-center justify-center'
              onClick={handleTextTranslation}
              disabled={loading}
            >

              {loading ? (
                <LoaderCircle className='animate-spin' />
              ) : (
                "Translate"
              )}

            </button>

          </div>

          {/* Developer Credit & Tech Stack */}

          <div className='w-full mt-auto border-t border-slate-300 p-3 flex flex-col items-center justify-center gap-1'>

            <p className='text-lg text-slate-800 font-medium m-0'>
              Developed by Shah Mohd. Ijhar
            </p>

            <p className='text-sm text-slate-600 font-normal m-0'>
              Built with JavaScript | React.js | Tailwind CSS | RapidAPI
            </p>

            <p className='text-xs text-slate-400 font-normal m-0'>
              © 2026 All Rights Reserved.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;
