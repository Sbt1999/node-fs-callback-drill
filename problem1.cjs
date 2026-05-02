const fs = require('fs');
const path = require('path');

const folderName = '../randomJSONfiles';

fs.mkdirSync(folderName, { recursive: true });

function createJSONfiles(files, data, callback) {

    const filePath = path.join(folderName, files);
    fs.writeFileSync(filePath, JSON.stringify(data));
    callback(files);

}

function deleteJSONfiles(files) {

    const filePath = path.join(folderName, files);
    fs.unlinkSync(filePath);

}

module.exports = { createJSONfiles, deleteJSONfiles };






// console.log("Folder created: randomJSONfiles");

// // step 2 -> write 3 files inside the folder

// for(let i = 0; i < 10; i++){

//     const fileName = `file${i}.json`;
//     const filePath = path.join('randomJSONfiles', fileName);

//     console.log('File written: ', fileName);

//     console.log('Deleted', fileName);
// }


// //Step-2 -> Read the folder to see what's inside

// const files = fs.readdirSync('randomJSONfiles');
// console.log('Files in folder:', files);

// // Step 3 ->    Delete each file one by one

// // files.forEach(function(file){
// //     const filePath = path.join('randomJSONfiles', file);
// //     fs.unlinkSync(filePath);
// //     console.log('Deleted', file);
// // })

// // // Step 5 -> Remove the empty folder

// fs.rmdirSync('randomJSONfiles');
// console.log('Folder deleted : randomJSONfiles');
// console.log('Done!');