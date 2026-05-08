import { useEffect,useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const savedNotes=localStorage.getItem("notes");
  const [notes,setNotes]=useState(
    savedNotes ? JSON.parse(savedNotes):
    [
    {id:1, note:"shoppingList",content:""},
    {id:2, note:"groceryList",content:""},
    {id:3, note:"to-doList",content:""}
  ]);
  const [searchTerm,setSearchTerm]= useState("");
  const filteredNotes=notes.filter((note)=>
  note.note.toLowerCase().includes(
    searchTerm.toLowerCase()
  ));

  const [selectedNote, setSelectedNote] = useState(null);
 
  useEffect(()=>{
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );
  },[notes]);

  const handleNode=()=>{
    const noteObject={
      id:Date.now(), note:"New Note", content:""
    };
    setNotes([...notes,noteObject]);
    setSelectedNote(noteObject);
  };
  return (
    <>
    <div className='flex flex-col md:flex-row h-screen'>
    <div className='w-full md:w-1/3 md:h-screen bg-gray-400 text-black p-4'>
    {/* <button className='bg-white text-black p-2 mb-4 gap-2 font-semibold border rounded'
    onClick={handleNode}
    >Add Note</button> */}
    <p className='font-semibold mb-2'>Notes</p>
    <input type="text"
    placeholder='search'
    className='p-2 mb-2 w-full outline-none focus:ring-2 focus:ring-blue-400'
    value={searchTerm}
    onChange={(e)=>{
     setSearchTerm(e.target.value)
    }}
     />

    <div className='space-y-4'>{filteredNotes.map((note)=>(
      <div key={note.id}
      onClick={() => {console.log(note)
        setSelectedNote(note)}}
      className={`p-2 rounded cursor-pointer text-white hover:bg-slate-700 transition-all duration-200 ${selectedNote?.id===note.id
        ?"bg-slate-600"
        :"bg-slate-900"
      }`}
      
      >{note.note}
       </div>
       
    ))}
     <button className='bg-white text-black p-2 mb-4 gap-2 font-semibold border rounded transition-all duration-200 hover:scale-105'
    onClick={handleNode}
    >Add Note</button>
    </div>
    </div>
      
     {/*RIGHT SIDE */}

    <div className='flex-1 bg-slate-600 text-white p-4'>
      
      <input type="text"
      placeholder='Title'
      className='w-full p-2 border rounded text-black outline-none focus:ring-2 focus:ring-blue-400'
      value={selectedNote?.note || ""}
      onChange={(e)=>{
        const updatedNote={
        ...selectedNote,note:e.target.value
      };
      setSelectedNote(updatedNote);

      setNotes(
        notes.map((n)=>
        n.id===updatedNote.id? updatedNote:n)
      
      );
      }}
       />
      <textarea
      placeholder='Write your note....'
      className='w-full h-64 p-2 border rounded mt-4 text-black outline-none focus:ring-2 focus:ring-blue-400'
       value={selectedNote?.content || ""}
         onChange={(e)=>{
        const updatedNote={
        ...selectedNote,content:e.target.value
      };
      setSelectedNote(updatedNote);
      setNotes(
        notes.map((n)=>
        n.id===updatedNote.id? updatedNote:n));
         }}
      ></textarea>
       <button className='bg-white text-black rounded border p-2 transition-all duration-200 hover:scale-105 font-semibold'
       onClick={()=>{
        setNotes(
        notes.filter((n)=>n.id!==selectedNote.id));
        setSelectedNote(null);
       }}
       >Delete</button>
    
      
    </div>
   
    </div>
    </>
  )
}

export default App
