"use client";

import { deleteTask } from '@/storage';
import Link from 'next/link';
import { useEffect, useState } from 'react'
import { Button, Table } from 'react-bootstrap';

export default function AddedTasks(){
    const [tasks, setTasks] = useState([]);

    useEffect(()=>{
      // Load tasks from localStorage (expecting JSON entries keyed by taskId)
      const storedTasks = [];
      for(let i = 0; i < localStorage.length; i++){
        const key = localStorage.key(i);
        const value = localStorage.getItem(key);
        try{
          const obj = JSON.parse(value);
          if (obj && obj.taskId && obj.taskName) {
            storedTasks.push(obj);
            continue;
          }
        } catch(e){
          // not JSON — fallthrough to legacy handling
        }
        // legacy/unknown format: use key as id and store raw value as time
        storedTasks.push({ taskId: key, taskName: key, taskTime: value });
      }
      setTasks(storedTasks);
    }, [])

    // wrapper so we can pass the id and update state
    const handleDelete = (id) => {
      deleteTask(id);
      setTasks(prev => prev.filter(t => t.taskId !== id));
    };

    return(
        <Table striped bordered hover>
      <thead>
        <tr>
          <th>Task Name</th>
          <th>Task Time</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task, index) => (
          <tr key={task.taskId || index}>
            <Link href={`/${task.taskId}`}><td>{task.taskName}</td></Link>
            <td>{task.taskTime}</td>
            <td><Button onClick={() => handleDelete(task.taskId)}>Delete</Button></td>
          </tr>
        ))}
      </tbody>
    </Table>
    )
}

// storedTasks is no longer needed here; remove export if not used
