import fsP from 'fs/promises';
import fs from 'fs';
import csv from 'csv-parser';

// /**
//  * 
//  * @returns array of objects with shoes data
//  */
// async function getWatchData(filePath){
//   const results = [];
//   try {
//     await fsP.access(filePath);
//     const stats = await fsP.stat(filePath);
//     if (stats.isFile()){
//       await new Promise((resolve, reject) => {
//         fs.createReadStream(filePath).
//           pipe(csv()).
//           on('data', (data)=>{
//             const modifiedData = {
//               ...data,
//               profit: data.revenue - data.budget
//             };
//             results.push(modifiedData);
//           }).
//           on('end', ()=>{
//             resolve();
//           }).
//           on('error', (error) => {
//             reject(new Error(`Error reading CSV File: ${error.message}`));
//           });
//       });
//     }
//     return results;
//   } catch(e){
//     throw new Error(e);
//   }
// }

/**
 * 
 * @returns array of objects with watches data
 */
async function getShoesData(filePath){
  const results = [];
  try {
    await fsP.access(filePath);
    const stats = await fsP.stat(filePath);
    if (stats.isFile()){
      await new Promise((resolve, reject) => {
        fs.createReadStream(filePath).
          pipe(csv()).
          on('data', (data)=>{
            results.push(data);
          }).
          on('end', ()=>{
            resolve();
          }).
          on('error', (error) => {
            reject(new Error(`Error reading CSV File: ${error.message}`));
          });
      });
    }
    return results;
  } catch(e){
    throw new Error(e);
  }
}

export {getShoesData};