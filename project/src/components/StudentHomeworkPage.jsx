import React, { useEffect, useState } from 'react';

export default function StudentHomeworkPage() {
  const [homework, setHomework] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1️⃣ Fetch all homework on mount
  useEffect(() => {
    const fetchHomework = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/homework");
        if (!res.ok) throw new Error("Failed to fetch homework");
        const data = await res.json();
        setHomework(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomework();
  }, []);

  // 2️⃣ Handle "Mark Done" click
  const handleComplete = async (id) => {
    try {
      const hw = homework.find((h) => h.id === id);
      const isCompleted = hw.status === "Completed";

      const res = await fetch(`http://127.0.0.1:8000/homework/${id}/count`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ increment: !isCompleted }), // backend decides what to do
      });

      if (!res.ok) throw new Error("Failed to update homework status");

      const updatedHomework = await res.json();

      // update UI immediately
      setHomework((prev) =>
        prev.map((task) => (task.id === id ? updatedHomework : task))
      );
    } catch (err) {
      console.error(err);
    }

    setHomeworkId(prevId => 
    prevId.map(todo => 
      todo.id === id
      ? { ...todo, completed: !todo.completed } // Toggle only the matching ID
      : todo
    )
  );
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className='h-20 text-[white] text-[1.3rem] text-center pt-5 bg-[#2d2dfe]'>
        Student's Homework Dashboard
      </h1>

      {homework.length === 0 ? (
        <p>No homework assigned</p>
      ) : (
        <div className='w-screen p-10'>
          <h2 className='text-[1.2rem] mt-4'>Homeworks Assigned</h2>
          <ul className='flex flex-col gap-5 flex-wrap'>
            {homework.map(hw => (
              <li key={hw.id} className='w-full h-fit rounded-[20px] flex flex-wrap gap-5 md:gap-10 p-6 bg-[#f4f4f4]'>
                <div><p className='text-[0.9rem]'>Title:</p>
                <p className='w-fit h-fit py-2 px-4 rounded-[10px] bg-[#e6e3e3]'><strong>{hw.title}</strong></p></div>
                <div><p className='text-[0.9rem]'>Subject:</p>
                <p className='w-fit h-fit py-2 px-4 rounded-[10px] bg-[#e6e3e3]'><strong>{hw.subject}</strong></p></div>
                <div><p className='text-[0.9rem]'>Due Date:</p>
                <p className='w-fit h-fit py-2 px-4 rounded-[10px] bg-[#e6e3e3]'><strong>{hw.dueDate}</strong></p></div>
                <div><p className='text-[0.9rem]'>Date Uploaded:</p>
                <p className='w-fit h-fit py-2 px-4 rounded-[10px] bg-[#e6e3e3]'><strong>{hw.date}</strong></p></div>
                <div><p className='text-[0.9rem]'>Description:</p>
                <p className='w-fit h-fit py-2 px-4 rounded-[10px] bg-[#e6e3e3]'><strong>{hw.description}</strong></p></div>
                <div><p className='text-[0.9rem]'>Main Points:</p>
                <p className='w-fit h-fit py-2 px-4 rounded-[10px] bg-[#e6e3e3]'><strong>{hw.points}</strong></p></div>

                <div><p className='text-[0.9rem]'>Your Status:</p>
                <p className='w-fit h-fit py-2 px-4 rounded-[10px] bg-[#e6e3e3]'>
                  <strong>{hw.status}</strong>
                </p></div>

                <div><p className='text-[0.9rem]'>Actions:</p>
                <div className='flex gap-4'>
                  <button
                    onClick={() => handleComplete(hw.id)}
                    className={`cursor-pointer ${hw.status === "Completed" ? "text-[gray]" : "text-[green]"}`}
                  >
                    {hw.status === "Completed" ? "↩ Undo Done" : "✅ Mark Done"}
                  </button>
                  <button className='text-[#0004ff] cursor-pointer'>😒 Ignore</button>
                </div></div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
