// yek file ko write aur create karne ka code hojayega 


import { writeFile, appendFile, mkdir, readdir } from 'fs/promises';

import os from 'os';

console.log('Operating System:', os.platform());
console.log('CPU Architecture:', os.arch());
console.log('Total Memory:', os.totalmem());
console.log('Free Memory:', os.freemem());
console.log('user info', os.userInfo());
console.log('uptime', os.uptime());
console.log('This is the filemodule.js in day02 directory.');

console.log('Current Directory:', process.cwd());
console.log('home Directory:', os.homedir());
console.log('hostname', os.hostname());


// const writefilecontent= async (filepath,content)=> {
//     try {
//         await writeFile (filepath,content);
//         console.log('File written successfully');
//     } catch (error) {
//         console.error('Error writing file:', error);
//     }
//   }      
//         await writefilecontent('python.txt','This is sample file created using fs module in node.js');


// append data to file 

// const appendfilecontent= async (filepath,content)=> {
//     try {
//         await writeFile (filepath,content);
//         console.log('File appended successfully');
//     } catch (error) {
//         console.error('Error appending file:', error);
//     }  
//   }
    
//     await appendfilecontent('python.txt','\n This is appended data to file using fs module in node.js');


// to create the directory 

// const createfolder = async (dirpath) => {
//   try {
//     await mkdir(dirpath, { recursive: true });
//     console.log('Folder created successfully ✅');
//   } catch (error) {
//     console.error('Error creating folder:', error);
//   }
// };

// await createfolder('newfolder/day101');


// to read from any directory 
const raedDir= async(dirpath)=>{
    const files=await readdir(dirpath);
    console.log(files);
}

await raedDir('newfolder');




// console.log('This is the filemodule.js in day02 directory.');

// const readfilecontent= async(filepath)=> {
//     try {
//         const data= await readFile(filepath,'utf-8'); 
//         console.log(data);
//     } catch (error) {
//         console.error('Error reading file:', error);
//     }
//   }

//   await readfilecontent('Sample.txt');






// yekfile read karna ka code ho gya 

// import {readFile} from 'fs/promises';

// console.log('This is the filemodule.js in day02 directory.');

// const readfilecontent= async(filepath)=> {
//     try {
//         const data= await readFile(filepath,'utf-8'); 
//         console.log(data);
//     } catch (error) {
//         console.error('Error reading file:', error);
//     }
//   }

//   await readfilecontent('Sample.txt');