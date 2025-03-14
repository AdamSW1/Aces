/**
 * Does a fetch and handles possible errors properly.
 * @param {String} url the url to fetch from 
 * @param {Object} options contains options for the fetch, example different methods (POST, PUT, etc)
 * @returns the fetched object if success, null if an error occurs
 */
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