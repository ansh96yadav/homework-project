import React from 'react'
import { useState,useEffect } from 'react'

function TeacherHomeworkPage() {
  const[tasks, setTasks] = useState([])
  const[form, setForm] = useState({title:"",description:'',subject:'',dueDate:'',points:''})
  const[x, setX] = useState(1000)

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
  }


 const fetchTasks = async () => {
  const res = await fetch("http://127.0.0.1:8000/homework");
  const data = await res.json();
  console.log("Fetched data:", data);
  setTasks(data);
};

useEffect(() => {
  fetchTasks();
}, []);


  const handleSubmit = async (e) => {



    e.preventDefault();
    if(!form.title || !form.subject || !form.dueDate) return alert("Enter Title, Due Date, Subject!");
  const currentDate = new Date().toISOString();
  const newTask = {...form, id: x, date_uploaded: currentDate, status:"Pending"}
    setTasks([...tasks, newTask])
    setForm({ title: "", description: "", dueDate: "" , points: ''})
    setX(x+1)

    const response = await fetch("http://127.0.0.1:8000/homework", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: form.title,
      subject: form.subject,
      description: form.description,
      dueDate: form.dueDate,
      date: new Date().toLocaleDateString(),
      status: "Pending",
      points: form.points,
    }),
  });
    if (response.ok) {
    await fetchTasks();
    setForm({ title: "", description: "", subject: "", dueDate: "" , points: ''});
  } else {
    console.error("Failed to post homework");
  }
};

  const deleteTask = async (id) => {
    await fetch(`http://127.0.0.1:8000/homework/${id}`, {
    method: "DELETE"
  });
    setTasks(tasks.filter((task) => task.id !== id));
  }

  

  return (
    <div className='min-h-screen bg-gray-50'>
      <nav className='bg-[#2b2bfe] text-white p-4 flex justify-between items-center shadow-md'>
        <h1 className='text-[1.2rem] font-extrabold'>📘Teacher Dashboard</h1>
        <ul className='list-none flex gap-10'><li className='px-2 py-1  cursor-pointer hover:bg-[#5151ff]'>Home</li>
        <li className='px-2 py-1 hover:bg-[#5151ff] cursor-pointer'>Students</li>
        <li className='px-2 py-1 hover:bg-[#5151ff] cursor-pointer'>Analytical</li></ul>
      </nav>
      <div className='max-w-5xl mx-auto p-6'>
        <div className='p-6 bg-white rounded-2xl mb-8 shadow-md'>
          <h2 className='text-lg pb-4 font-semibold'>Add New Homework</h2>
          <form onSubmit={handleSubmit} className='flex flex-col'> 
              <div className='flex flex-col'><label htmlFor='title' className='text-[0.9rem]'>Title:</label>
            <input 
            type='text'
            id='title'
            value={form.title}
            onChange={handleChange}
            name='title'
            placeholder='Title'
            className='bg-[#eeecec] p-2 rounded-md w-full'
            /></div>
            <div className='mt-[1rem]'>
              <label htmlFor='duedate' className='text-[0.9rem]'>Due Date:</label>
              <input 
              type='date'
              value={form.dueDate}
              onChange={handleChange}
              name='dueDate'
              id='duedate'
              className='bg-[#eeecec] text-[black] p-2 rounded-md w-full placeholder:text-[gray]'
              />
            </div>
            <div className='mt-[1rem]'>
              <label htmlFor='subject' className='text-[0.9rem]'>Subject:</label>
              <input 
              type='text'
              value={form.subject}
              onChange={handleChange}
              placeholder='Subject'
              id='subject'
              name='subject'
              className='bg-[#eeecec] p-2 rounded-md w-full'
              />
            </div>
            <div className='mt-[1rem]'>
              <label htmlFor='points' className='text-[0.9rem]'>Main Point/Note:</label>
              <input 
              type='text'
              value={form.points}
              onChange={handleChange}
              placeholder='Any Important Point'
              id='points'
              name='points'
              className='bg-[#eeecec] p-2 rounded-md w-full'
              />
            </div>
            <div className='mt-[1rem]'>
              <label htmlFor='description' className='text-[0.9rem]'>Description:</label>
              <textarea 
              name='description'
              id='description'
              value={form.description}
              onChange={handleChange}
              placeholder='Description (optional)'
              className="bg-[#eeecec] p-2 rounded-md h-30 max-h-40 w-full"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 mt-[2rem] cursor-pointer mx-auto rounded-md"
            >
              Post Homework
            </button>
          </form>
        </div>
      </div>
      <div className="bg-white p-6 m-20 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Posted Homework</h2>
          { tasks.length === 0 ? (
            <p className="text-gray-500">No homework added yet.</p>
          ) : (
            <div className='flex flex-col gap-10'>
              {tasks.map((task) => (
                <table className="w-full text-left  rounded-[20px] border border-collapse">
              <thead>
                <tr className='border-b bg-[#d2d2d2]'>
                  <th className="p-2">Title</th>
                   <th className="p-2">Due Date</th>
                   <th className="p-2">Status</th>
                   <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                
                  <tr key={task.id} className="border-b border-[#c8c8c8] hover:bg-[#efefef]">
                    <td className='p-2'>{task.title}{task.completion_count}</td>
                    <td className='p-2'>{task.dueDate}</td>
                    <td className={`p-2 font-medium ${task.status === 'Completed' ? 'text-[#64fb7d]' : 'text-[#ff157a]'}`}>{task.status}</td>
                    <td className="p-2 flex gap-3"><button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-600 hover:text-red-800 cursor-pointer my-auto"
                      >
                        🗑 Delete
                      </button></td>
                      
                  </tr>
                  </tbody>
              <thead>
                <tr className='border bg-[#d2d2d2]'>
                  <th className='p-2'>Subject</th>
                   <th className='p-2'>Important Points</th>
                   <th className='p-2'>Uploaded Date</th>
                   <th className='p-2'>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr key={task.id} className='border-b hover:bg-[#efefef]'>
                <td className='p-2 hover:bg-[#e8e7e7]'>{task.subject}</td>
                      <td className='p-2'>{task.points}</td>
                      <td className='p-2'>{task.date}</td>
                      <td className='p-2'>{task.description}</td></tr>
              </tbody></table>
                ))}
              </div>   
          )
          }
      </div>
      <div className="bg-yellow-50 p-4 rounded-xl mt-8 text-gray-700">
           <strong>🔔 Coming Soon:</strong> Reminder alerts & progress tracking!
         </div>
    </div>
  )
}

export default TeacherHomeworkPage

