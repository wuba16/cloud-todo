import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import useTasks from '../hooks/useTasks';
import TaskItem from '../components/TaskItem';

function Home() {
  const { currentUser, logout } = useAuth();
  const { tasks, loading } = useTasks(currentUser?.uid);
  const [newTask, setNewTask] = useState('');
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();

  // Add a new task to Firestore
  async function handleAddTask(e) {
    e.preventDefault();
    if (newTask.trim() === '') return;
    setAdding(true);
    await addDoc(collection(db, 'tasks'), {
      title: newTask.trim(),
      completed: false,
      userId: currentUser.uid,
      createdAt: serverTimestamp()
    });
    setNewTask('');
    setAdding(false);
  }

  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch {
      alert('Failed to log out');
    }
  }

  const remaining = tasks.filter(t => !t.completed).length;

  return (
    <div style={{maxWidth:'600px',margin:'40px auto',padding:'0 1rem'}}>

      {/* Header */}
      <div style={{display:'flex',justifyContent:'space-between',
        alignItems:'center',marginBottom:'1.5rem'}}>
        <div>
          <h2 style={{margin:0}}>My Tasks</h2>
          <p style={{margin:0,color:'#888',fontSize:'13px'}}>
            {remaining} task{remaining !== 1 ? 's' : ''} remaining
          </p>
        </div>
        <div>
          <span style={{fontSize:'13px',color:'#888',marginRight:'12px'}}>
            {currentUser?.email}
          </span>
          <button onClick={handleLogout}
            style={{padding:'6px 14px',background:'#f44336',color:'white',
            border:'none',borderRadius:'4px',cursor:'pointer',fontSize:'13px'}}>
            Logout
          </button>
        </div>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask}
        style={{display:'flex',gap:'8px',marginBottom:'1.5rem'}}>
        <input
          type="text"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          style={{flex:1,padding:'10px 14px',fontSize:'14px',
          border:'1px solid #ddd',borderRadius:'6px',outline:'none'}} />
        <button type="submit" disabled={adding}
          style={{padding:'10px 20px',background:'#4CAF50',color:'white',
          border:'none',borderRadius:'6px',cursor:'pointer',fontSize:'14px'}}>
          {adding ? '...' : '+ Add'}
        </button>
      </form>

      {/* Task List */}
      {loading ? (
        <p style={{textAlign:'center',color:'#888'}}>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p style={{textAlign:'center',color:'#bbb',marginTop:'3rem'}}>
          No tasks yet — add one above!
        </p>
      ) : (
        tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))
      )}

    </div>
  );
}

export default Home;