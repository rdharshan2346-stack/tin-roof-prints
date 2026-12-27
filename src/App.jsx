import { useState } from 'react'
import { PRINTS, Print, inkName, inkHex } from './prints.jsx'

const SIZES = { A3: 450, A2: 750 }
const PULL_WORDS = ['First ink', 'Second ink', 'Third ink']

export default function App() {
  const [picked, setPicked] = useState(PRINTS[0])
  const [size, setSize] = useState('A3')
  const [pulls, setPulls] = useState(3)
  const [tube, setTube] = useState([])

  const total = tube.reduce((sum, item) => sum + SIZES[item.size], 0)
  const add = () => setTube([...tube, { key: crypto.randomUUID?.() ?? String(Math.random()), print: picked, size }])
  const remove = (key) => setTube(tube.filter((item) => item.key !== key))

  return (
    <main>
      {/* 1. The wall: its colour follows the print you pick */}
      <section style={{ background: picked.wall, color: picked.onWall }} className="px-5 pb-10 pt-5 transition-colors duration-500 md:px-12">
        <header className="flex items-baseline justify-between gap-4">
          <p className="tall text-3xl">Tin Roof Prints</p>
          <a href="#tube" className="text-lg underline underline-offset-4">Your tube ({tube.length})</a>
        </header>

        <div className="mx-auto mt-8 grid max-w-6xl gap-x-12 gap-y-8 md:mt-10 md:grid-cols-[1.25fr_1fr] md:grid-rows-[auto_1fr]">
          <h1 className="tall text-[clamp(4.5rem,23vw,6.5rem)] md:text-[clamp(7rem,13vw,11rem)]">Paper for<br />bare walls</h1>

          <div className="md:col-start-2 md:row-span-2 md:self-center">
            <div key={picked.id} className="hang relative mx-auto max-w-sm -rotate-[1.5deg] shadow-[14px_20px_0_rgba(0,0,0,0.22)]">
              <Print print={picked} grain className="block w-full" />
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 rotate-2 bg-[#efe3b4]/85" />
            </div>
          </div>

          <div className="max-w-md self-start">
            <p className="text-xl leading-relaxed">Screen prints of small things from a South Indian summer, pulled by hand, one ink at a time.</p>
            <fieldset className="mt-6 flex gap-3">
              <legend className="mb-2 text-lg font-bold">{picked.name}</legend>
              {Object.entries(SIZES).map(([name, price]) => (
                <label key={name} className="cursor-pointer border-2 border-current px-4 py-2 text-lg has-checked:font-extrabold has-checked:shadow-[4px_4px_0_currentColor] has-focus-visible:outline-3 has-focus-visible:outline-offset-8 has-focus-visible:outline-current">
                  <input type="radio" name="size" className="sr-only" checked={size === name} onChange={() => setSize(name)} />
                  {name}, ₹{price}
                </label>
              ))}
            </fieldset>
            <button onClick={add} style={{ background: picked.onWall, color: picked.wall }} className="mt-5 cursor-pointer px-7 py-3 text-xl font-extrabold">
              Add to tube
            </button>
          </div>
        </div>

        <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-3 gap-4 md:grid-cols-6">
          {PRINTS.map((print) => (
            <li key={print.id}>
              <button
                onClick={() => setPicked(print)}
                aria-pressed={picked.id === print.id}
                aria-label={`Hang ${print.name}`}
                className="block w-full cursor-pointer border-4 border-transparent transition-transform hover:-translate-y-1 aria-pressed:-translate-y-3 aria-pressed:border-current"
              >
                <Print print={print} className="block w-full" />
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. How it is made: add the inks one by one */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-12">
        <div>
          <h2 className="tall text-balance text-7xl md:text-8xl">Built one ink at a time</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed">Every colour is its own pass through its own screen. Press each one to see {picked.name} come together.</p>
          <div className="mt-6 grid max-w-md">
            {picked.layers.map(([ink], i) => (
              <button
                key={ink}
                onClick={() => setPulls(i + 1)}
                aria-pressed={pulls === i + 1}
                className="flex cursor-pointer items-center gap-4 border-t-2 border-night py-4 text-left text-xl aria-pressed:font-extrabold"
              >
                <span aria-hidden="true" className="size-8 shrink-0" style={{ background: inkHex[ink], opacity: i < pulls ? 1 : 0.2 }} />
                {PULL_WORDS[i]}: {inkName[ink]}
              </button>
            ))}
          </div>
        </div>
        <Print print={picked} pulls={pulls} grain title={`${picked.name} with ${pulls} of 3 inks printed`} className="mx-auto block w-full max-w-sm border-2 border-night" />
      </section>

      {/* 3. The tube */}
      <section id="tube" className="bg-night px-5 py-16 text-paper md:px-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="tall text-7xl">Your tube</h2>
          {tube.length === 0 ? (
            <p className="mt-5 text-lg">Nothing rolled up yet. Pick a print on the wall and press “Add to tube”.</p>
          ) : (
            <>
              <ul className="mt-6">
                {tube.map((item) => (
                  <li key={item.key} className="flex items-center gap-4 border-t border-paper/40 py-3">
                    <Print print={item.print} className="w-12 shrink-0" />
                    <span className="grow text-lg">{item.print.name}, {item.size}</span>
                    <span className="text-lg">₹{SIZES[item.size]}</span>
                    <button onClick={() => remove(item.key)} className="cursor-pointer underline underline-offset-4">Remove</button>
                  </li>
                ))}
              </ul>
              <p className="tall mt-4 border-t-2 border-paper pt-5 text-5xl" aria-live="polite">Total ₹{total}</p>
            </>
          )}
          <p className="mt-14 text-sm">Sample design. Tin Roof Prints is a made-up shop, so nothing here is for sale.</p>
        </div>
      </section>
    </main>
  )
}
