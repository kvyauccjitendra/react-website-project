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
    <div className="py-10 px-18 gap-10 items-center justify-between h-[90vh]">
      {/* <button onClick={BtnClick}>Click Me</button>
      <div className="py-1 mr-1 " id="appnd">
        <label className="my-1.5">Please Type Here anything</label>
        <input onChange={OnChange} className="py-2.5 mx-1.5 rounded-full border border-amber-300 text-center" type="text" name="type" placeholder="Type Here......" />
        <div className="appin">{type}</div>
      </div> */}
      <div className="flex w-1/2 bg-black p-5 gap-5">
        <form onSubmit={(e)=>{formSubmitHandler(e)}}>
          <h3 className="text-white text-2xl font-bold text-center">Add Notes</h3>
          <input type="text" name="note" placeholder="Enter Note Title" className="gap-4 py-2 w-full text-black bg-white mb-2 rounded-2xl  text-center" onChange={(e)=>{setNote(e.target.value)}} />
          <textarea name="note_details" placeholder="Enter Note Details Here" className="py-2 text-black bg-white w-full gap-4  text-center rounded-2xl" onChange={(e)=>{setNoteDetails(e.target.value)}}></textarea>
          <button className="text-black bg-white rounded-3xl active:text-black active:bg-green-400 py-5 px-5 w-full">Add Note</button>
        </form>
      </div>
      <div className="w-1/2">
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
