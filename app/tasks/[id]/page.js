"use client";

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Card from 'react-bootstrap/Card';
import { tasksArray } from '@/storage';



export default function taskDetails(){
    const router = useRouter();
    const { id } = useParams();
    const search = useSearchParams();
    const category = search.get('category');

    // lookup task once params available
    const foundTask = JSON.parse(localStorage.getItem(id) || {});
    const t_name = foundTask.taskName || 'null';
    const t_time = foundTask.taskTime || 'null';

    return(
        <>
          This page shows {id} task {category}. <br/>
                
          <Card style={{ width: '18rem' }}>
                    
            <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>
                  {t_name} is allocated at {t_time}
                </Card.Text>
            </Card.Body>
        </Card>

        </>
    )
}