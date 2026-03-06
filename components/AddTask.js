"use client";

import { useForm } from "react-hook-form";
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Button from 'react-bootstrap/Button';
import { useEffect, useState } from "react";
import { setData } from '../storage.js';
import { useRouter } from "next/navigation";

export default function AddTask(){
    const{register,handleSubmit} = useForm();
    const router = useRouter();
    function submitForm(data){
        // generate a simple unique id for the task
        const taskId = (Date.now() + Math.floor(Math.random()*1000)).toString();
        const entry = { ...data, taskId };
        setData(entry);
        console.log('Created task', entry);
        router.push('/tasks');
    };

    // }


   




    return(
        <form onSubmit={handleSubmit(submitForm)}>
            

        <InputGroup className="mb-3" style={{width: '50%'}} >
        <InputGroup.Text id="basic-addon2" style={{margin: '0px 0px 0px 10px'}}>Task Name</InputGroup.Text>
        <Form.Control
          placeholder="Task name"
          aria-label="Task name"
          aria-describedby="basic-addon1"
          {...register('taskName')}

        /> 
        
        </InputGroup>

        <Form.Group controlId="taskTime">
            <InputGroup className="mb-3" style={{width: '50%'}} >
            <InputGroup.Text id="basic-addon3" style={{margin: '0px 0px 0px 10px'}}>Task time</InputGroup.Text>
            <Form.Control placeholder="Select time" type="time" {...register('taskTime')}/>            
            </InputGroup>  
            
        </Form.Group>
        <br/>
       

        <Button type='submit'  variant="primary"  style={{margin: '0px 0px 0px 10px'}}>Add Task</Button>




        </form>
    )

}
