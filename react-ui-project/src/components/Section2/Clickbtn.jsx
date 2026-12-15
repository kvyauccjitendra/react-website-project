import { useState } from "react"
const Clickbtn = () => {
    const [type, setType] = useState('');
    const [items, setItem] = useState([]);
    const BtnClick = () => {
        alert("You Clicked Me :) ");
    }
    const OnChange = (e) => {
            setType(e.target.value);
            setItem( prev => [...prev, e.target.value]);

    }
  return (
    <div className="py-10 px-18 gap-10 items-center justify-between h-[90vh]">
      <button onClick={BtnClick}>Click Me</button>
      <div className="py-1 mr-1 " id="appnd">
        <label className="my-1.5">Please Type Here anything</label>
        <input onChange={OnChange} className="py-2.5 mx-1.5 rounded-full border border-amber-300 text-center" type="text" name="type" placeholder="Type Here......" />
        <div className="appin">{type}</div>
        <div className="items">
            {items.map((key, value) => (
                <p key={value}>{key}</p>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Clickbtn
