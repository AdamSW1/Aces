import { useEffect, useState } from 'react';
import '../styles/hello.css';

export default function HelloWorld() {
  const [text, setText] = useState({});

  async function fetchInfo(url){
    try {
      const result = await fetch(url);
      if (!result.ok){
        console.error(result.status);
      }
      const obj = await result.json();
      return obj;
    }catch(error){
      console.error('Error Fetching Data:', error);
      return null;
    }
  }

  useEffect(()=>{
    async function fetchData(){
      const data = await fetchInfo('/api/HelloWorld');
      setText(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h1>{text.result}</h1>
    </div>
  );
}