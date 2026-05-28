import React, { useState } from 'react';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';

function TaskItem({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.title);

  // Mark task complete / incomplete
  async function toggleComplete() {
    await updateDoc(doc(db, 'tasks', task.id), {
      completed: !task.completed
    });
  }

  // Save edited title
  async function saveEdit() {
    if (editText.trim() === '') return;
    await updateDoc(doc(db, 'tasks', task.id), {
      title: editText.trim()
    });
    setIsEditing(false);
  }

  // Delete task
  async function handleDelete() {
    if (window.confirm('Delete this task?')) {
      await deleteDoc(doc(db, 'tasks', task.id));
    }
  }

  return (
    <div style={{
      display:'flex', alignItems:'center', gap:'10px',
      padding:'12px 16px', marginBottom:'8px',
      border:'1px solid #e0e0e0', borderRadius:'8px',
      background: task.completed ? '#f9f9f9' : '#fff'
    }}>

      {/* Checkbox */}
      <input type="checkbox" checked={task.completed}
        onChange={toggleComplete}
        style={{width:'18px',height:'18px',cursor:'pointer'}} />

      {/* Title or Edit Input */}
      {isEditing ? (
        <input value={editText}
          onChange={e => setEditText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && saveEdit()}
          style={{flex:1,padding:'6px',fontSize:'14px',border:'1px solid #2196F3',borderRadius:'4px'}}
          autoFocus />
      ) : (
        <span style={{
          flex:1, fontSize:'14px',
          textDecoration: task.completed ? 'line-through' : 'none',
          color: task.completed ? '#aaa' : '#333'
        }}>{task.title}</span>
      )}

      {/* Buttons */}
      {isEditing ? (
        <>
          <button onClick={saveEdit}
            style={{padding:'5px 12px',background:'#4CAF50',color:'white',
            border:'none',borderRadius:'4px',cursor:'pointer',fontSize:'12px'}}>
            Save
          </button>
          <button onClick={() => { setIsEditing(false); setEditText(task.title); }}
            style={{padding:'5px 12px',background:'#9e9e9e',color:'white',
            border:'none',borderRadius:'4px',cursor:'pointer',fontSize:'12px'}}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <button onClick={() => setIsEditing(true)}
            style={{padding:'5px 12px',background:'#2196F3',color:'white',
            border:'none',borderRadius:'4px',cursor:'pointer',fontSize:'12px'}}>
            Edit
          </button>
          <button onClick={handleDelete}
            style={{padding:'5px 12px',background:'#f44336',color:'white',
            border:'none',borderRadius:'4px',cursor:'pointer',fontSize:'12px'}}>
            Delete
          </button>
        </>
      )}
    </div>
  );
}
export default TaskItem;