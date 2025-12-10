function CurrencyInput({ 
    label, 
    amount, 
    onAmountChange, 
    currency="usd", 
    onCurrencyChange,
    currencyOptions =[],
}) {
  return (
    <div className="mb-4">
      <p className="mb-2">{label}</p>
    <div className="flex gap-2 justify-center items-center">
      <input 
        type="number"
        placeholder="Amount"
        className="w-md p-2 rounded bg-slate-700"
        value={amount}
        onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
      />

      <select className="w-auto p-2 rounded bg-slate-700"
        value={currency}
        onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
      >
        {currencyOptions.map((currencyVal) => (
            <option key={currencyVal} value={currencyVal}>
                {currencyVal}
            </option>
        )
    )}
      </select>
      </div>
    </div>
  );
}

export default CurrencyInput;
