import './App.css'
import { useState } from 'react'

function App() {
  // Making all states
  const [weight, setweight] = useState()
  const [bmi, setbmi] = useState('')
  const [message, setmessage] = useState("")
  const [feet, setFeet] = useState()
  const [inches, setInches] = useState()

  // Writing logic
  const calcBmi = (e) => {
    e.preventDefault()
    if (weight === 0 || (feet === 0 && inches === 0)) {
      alert("Please! Enter a valid weight and height..")
    } else {

      // Convert feet + inches → meters
      let totalFeet = parseFloat(feet) + (parseFloat(inches) / 12)
      let heightInMeter = totalFeet * 0.3048

      let bmiVal = weight / (heightInMeter ** 2)
      setbmi(bmiVal.toFixed(1))

      if (bmiVal < 18.5) {
        setmessage("You are Underweight")
      } else if (bmiVal >= 18.5 && bmiVal < 25) {
        setmessage("You are Healthy weight")
      } else if (bmiVal >= 25 && bmiVal < 30) {
        setmessage("You are Overweight")
      } else {
        setmessage("You are Obese")
      }
    }
  }


  const reload = () => {
    window.location.reload()
  }


  return (
    <>
      <div className="container m-auto flex items-center justify-center">
        <div className=' p-5 md:w-1/2 w-full text-white rounded-xl bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900'>

          <h2 className='font-bold text-2xl text-center my-4'>BMI Calculater</h2>
          <form onSubmit={calcBmi} >
            <div className='flex flex-col my-4 gap-2'>
              <label>Weight (kgs)</label>
              <input className='bg-white text-black px-2 py-1 outline-none rounded-xs' type="number" placeholder='Enter weight value...' value={weight} onChange={e => setweight(e.target.value)} />
            </div>
            <div className='flex flex-col my-4 gap-2'>
              <label>Height</label>
              <div className="flex gap-2 ">
                <input className='bg-white text-black w-full px-2 py-1 outline-none rounded-xs' type="number" placeholder='Feet' value={feet} onChange={e => setFeet(e.target.value)} />
                <input className='bg-white text-black w-full px-2 py-1 outline-none rounded-xs' type="number" placeholder='Inches' value={inches} onChange={e => setInches(e.target.value)} />
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <button className='btn bg-orange-600 rounded-lg text-white px-4 py-1' type='submit'>Submit</button>
              <button className='btn bg-orange-600 rounded-lg text-white px-4 py-1' type='submit' onClick={reload}>Reload</button>
            </div>
            <div className="text-center my-4">
              <h3>Your BMI is: {bmi}</h3>
              <p className='font-bold text-xl my-2'>{message}</p>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
