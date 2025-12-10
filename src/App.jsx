import { useState } from 'react'
import './App.css'
import CurrencyInput from './components/CurrencyInput'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {
  const [converted, setConverted] = useState(false)
  const [amount, setAmount] = useState(0)
  const [fromCurrency, setFromCurrency] = useState("usd")
  const [toCurrency, setToCurrency] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(fromCurrency);

  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFromCurrency(toCurrency);    
    setToCurrency(fromCurrency);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[toCurrency]);
  }

  const handleSubmit = (e) => {
    e.preventDefault();   // prevents page refresh (important)
    
    setConverted(true);
    convert();

    setTimeout(() => {
      setConverted(false);
    }, 1000);
  };

//   

  return (
    <div className='w-full h-screen bg-cover bg-no-repeat pt-10'
    style={{
            backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
        }}
    >
      <div className = 'text-white text-center max-w-2xl mx-auto p-6 rounded-3xl bg-indigo-950/60 backdrop-blur-md'>
      <h1 className='text-4xl mb-6'>Currency Converter</h1>

      <form onSubmit={handleSubmit}>
        
        <CurrencyInput 
        label="From" 
        amount = {amount}
        currencyOptions={options}
        onCurrencyChange={(currency) => setFromCurrency(currency)}
        onAmountChange={(amount) =>setAmount(amount)}
        currency={fromCurrency}
        />
        <button 
          className='bg-yellow-300 rounded-2xl mt-4 mb-6 p-2 text-sm text-black font-semibold'
          onClick={swap}
        >
          SWAP

        </button>
        <CurrencyInput 
        label="To" 
        amount = {convertedAmount}
        currencyOptions={options}
        onCurrencyChange={(currency) => setToCurrency(currency)}
        currency={toCurrency}
        />

        <button
          type="submit"
          className={`m-2 p-2 rounded-xl text-white font-bold cursor-pointer transition-all
            ${converted ? "bg-green-500" : "bg-blue-500"}`}
        >
          {converted ? "Done!" : "Convert"}
        </button>

      </form>
      </div>
    </div>
  )
}

export default App
