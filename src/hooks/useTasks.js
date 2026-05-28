import { useState, useEffect } from 'react';
import {
  collection, query, where,
  orderBy, onSnapshot
} from 'firebase/firestore';
import { db } from '../firebase';

function useTasks(userId) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, 'tasks'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(taskList);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return { tasks, loading };
}

export default useTasks;