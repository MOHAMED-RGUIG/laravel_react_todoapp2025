import axios from 'axios';
import {React,useEffect,useState} from "react";

export default function Home() {
    const [tasks,setTasks] = useState([]);
    const [categories,setCategories] = useState([]);
    const [page,setPage] = useState(1) ;

    useEffect(()=>{
      fetchTasks();
    },[page])

    const fetchTasks = async () => {
      try {
            const response = await axios.get(`/api/tasks?page=${page}`);
            console.log(response.data);
            setTasks(response.data);
            console.log(tasks);
      }catch(error){
        console.log(error);
      }
    }
    const fetchNextPrevTasks = (link) => {
      const url = new URL(link);
      setPage(url.searchParams.get('page'));
  }
    
    const renderPagination = () => (
      <ul className="flex space-x-1 pagination w-64 mx-auto mb-4">
        { tasks.links?.map((link,index)=>(
           <li key={index} className={ ` min-w-9 rounded-md py-2 px-3.5 border text-center text-sm transition-all shadow-md 
           cursor-pointer ml-2
           ${
            link.active
              ? "bg-blue-600 text-white" // active state
              : "bg-white text-gray-700 hover:bg-slate-700 hover:text-blue-600" // default state
          }`}>
             <a  onClick={()=> fetchNextPrevTasks(link.url)} >
              {link.label.replace('&laquo;', '').replace('&raquo;', '')} </a>
            </li>)) 
        }
    </ul>
    );
    const checkIfTaskIsDone = (done) => (
      done ? 
          (
          <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">Done</span>
          )
          :
          (
            <span className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">To do</span>
          )
  )


    return (
        <div className="container mx-auto px-4">
        <div className="pt-5 flex justify-center">
          <div className="w-full">
            <h1 className="text-black-600 text-2xl font-bold pt-6 text-center">My Tasks </h1>
<div className='mt-5 mb-5'> 
{/**add loop pour les tasks */}
{
tasks.data?.map(task=>(

  <div key={task.id} className="bg-white shadow-md rounded-2xl p-4 mt-3 flex justify-between items-start border-l-4 border-blue-600">
    <div className="space-y-2">
      <h3 className="text-blue-900 font-bold text-lg">{task.title}</h3>
      <div className="flex items-center text-gray-500 text-sm space-x-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A9 9 0 1118.804 5.12" />
        </svg>
        <span>{task.category.name}</span>
      </div>
      <div className="flex items-center text-gray-500 text-sm space-x-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A9 9 0 1118.804 5.12" />
        </svg>
        <span>{task.created_at}</span>
      </div>
      <div className="flex items-center text-gray-500 text-sm space-x-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
        </svg>
        <span>De 11:38 à 00:00</span>
      </div>
    </div>
    <div className="flex flex-col items-end space-y-2">
           <h6 className="pb-5">{checkIfTaskIsDone(task.done)}</h6>   
      <div className="flex space-x-2">
           <button className="text-blue-500 hover:text-blue-700">

          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5h2M5 11h2M12 12h0M17 17h2" />
          </svg>
        </button>
        <button className="text-blue-500 hover:text-blue-700">

          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5h2M5 11h2M12 12h0M17 17h2" />
          </svg>
        </button>
        <button className="text-red-500 hover:text-red-700">

          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  </div>
  
)
  
  )

  
  }
{/**add loop pour les tasks */}
  </div>
  <div className='flex'>
    <div className='p-2'>
        Show {tasks.from || 0} to {tasks.to  || 0 } from {tasks.total} results.
    </div>
    <div className='justify-center mx-auto'>
    {renderPagination()}
  </div>
  </div>
          </div>
        </div>
      </div>
      
    )
}

                                                        
                                                    