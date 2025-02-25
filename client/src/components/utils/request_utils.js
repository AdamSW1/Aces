export default async function fetchInfo(url, options){
  try {
    const result = await fetch(url, options);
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