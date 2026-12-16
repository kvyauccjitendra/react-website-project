import { useState } from "react"
const Clickbtn = () => {
    // const [type, setType] = useState('');
    // const [items, setItem] = useState([]);
    // const BtnClick = () => {
    //     alert("You Clicked Me :) ");
    // }
    // const OnChange = (e) => {
    //         setType(e.target.value);
    // }
    const [note,  setNote] = useState('');
    const [noteDetails,  setNoteDetails] = useState('');
    const [task, setTask] = useState([]);
    const formSubmitHandler = (e)=>{
          e.preventDefault();
          const copyTaks = [...task];
          copyTaks.push({note,noteDetails})
          setTask(copyTaks);
          console.log(copyTaks);
          // console.log("Note title "+note);
          // console.log("Not Details "+noteDetails);
    }
  return (
    // <div className="py-10 px-18 gap-10 items-center justify-between h-[90vh]">
    <div className="h-screen bg-black lg:flex text-white">
      {/* <button onClick={BtnClick}>Click Me</button>
      <div className="py-1 mr-1 " id="appnd">
        <label className="my-1.5">Please Type Here anything</label>
        <input onChange={OnChange} className="py-2.5 mx-1.5 rounded-full border border-amber-300 text-center" type="text" name="type" placeholder="Type Here......" />
        <div className="appin">{type}</div>
      </div> */}
        <form onSubmit={(e)=>{formSubmitHandler(e)}} className="flex lg:w-1/2 items-start gap-4 flex-col p-10">
          <h3 className="text-white text-2xl font-bold text-center">Add Notes</h3>
          <input type="text" name="note" placeholder="Enter Note Title" className="px-5 py-2 w-full border-2 outline-none rounded" onChange={(e)=>{setNote(e.target.value)}} />
          <textarea name="note_details" placeholder="Enter Note Details Here" className="px-5 w-full outline-none h-32 py-2 border-2 rounded" onChange={(e)=>{setNoteDetails(e.target.value)}}></textarea>
          <button className="text-black outline-none bg-white rounded-3xl active:text-black active:bg-green-400 py-5 px-5 w-full">Add Note</button>
        </form>
      <div className="lg:w-1/2 bg-gray-500 p-10">
        <h2 className="text-xl font-bold">Recent Notes</h2>
        <div className="flex gap-5 flex-wrap mt-5 h-full overflow-auto">
          <div className="h-52 w-40 rounded-2xl bg-white"></div>
        </div>
        
        {task.map((Elem,idx)=>{
          return(
            <div key={idx} className="p-4 mb-2.5 mt-2.5 bg-black text-white rounded-2xl leading-10">
              <h2 className="text-2xl font-bold">{Elem.note}</h2>
              <h3 className=" font-bold">{Elem.noteDetails}</h3>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Clickbtn
