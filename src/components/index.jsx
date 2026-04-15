import data from "./data.js";
import { useState } from "react";
import "./styles.css";


export default function Accordian(){
    const[selected, setSelected]=useState(null);
    const[enableMultiSelection,setEnableMultiSelection]=useState(false);
    const[multiple, setMultiple]=useState([]);

    function handleSingleSelection(getCurrentId){
      setSelected(getCurrentId===selected ? null: getCurrentId);
    }
    function handleMultiSelection(getCurrentId){
       let cpyMultiple=[...multiple];
       const findIndexOfCurrentId=cpyMultiple.indexOf(getCurrentId)
        console.log(findIndexOfCurrentId);

        if(findIndexOfCurrentId=== -1 )cpyMultiple.push(getCurrentId)
          else cpyMultiple.splice(findIndexOfCurrentId , 1)
          setMultiple(cpyMultiple)

    }
    console.log(selected, multiple );
  
    return <div className="wrapper">
           <button onClick={()=> setEnableMultiSelection(!enableMultiSelection)}>Enable Multi Selection</button>
           <div className="Accordian">
          {
            data && data.length > 0 ?
            data.map((dataItems)=>(<div className="items">
                <div onClick={enableMultiSelection ? ()=>handleMultiSelection(dataItems.id) :()=>handleSingleSelection(dataItems.id)} className="Tittle">
                   <h3>{dataItems.question}</h3>
                   <span>+</span> 
           </div>{
             enableMultiSelection ?
             multiple.indexOf(dataItems.id)!== -1 && 
               <div className="Content"> {dataItems.answer}</div>:
               selected ===dataItems.id && <div className="Content"> {dataItems.answer}</div>

           }

           {/* {
             selected ===dataItems.id ||
              multiple.indexOf(dataItems.id)!== -1 ?
              <div className="Content"> {dataItems.answer}</div>
               :null
           } */}

     </div>)
    )
     :(<div>No Data Found!</div>
 )} 
 </div>
 </div>;
}