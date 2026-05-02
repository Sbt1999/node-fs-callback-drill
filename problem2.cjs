/*
1. Read the given file lipsum.txt

2. Convert the content to uppercase & write to a new file. Store the name of the new file in filenames.txt

3. Read the new file and convert it to lower case. Then split the contents into sentences. Then write it to a new 
file. Store the name of the new file in filenames.txt

4. Read the new files, sort the content, write it out to a new file. Store the name of the new file in filenames.txt

5. Read the contents of filenames.txt and delete all the new files that are mentioned in that list simultaneously.

*/

const fs = require('fs');
const path = require('path');

function readGivenFile(fileName, callback){
    const content = fs.readFileSync(fileName, 'utf-8');
    console.log('Step 1 - File content:', content);
    callback(content);
}

function textToUpperCase(content, callback){
    const upperCase = content.toUpperCase();
    fs.writeFileSync('uppercase.txt', upperCase);
    fs.writeFileSync('filenames.txt', 'uppercase.txt\n')
    console.log('Step 2 - Uppercase file created: uppercase.txt');
    callback('uppercase.txt');
    
}

function readNewFile(fileName, callback){
    const content = fs.readFileSync(fileName, 'utf-8');
    const lowerCase = content.toLowerCase();
    console.log('Step 3 - Lowercase content:', lowerCase);
    callback(lowerCase);
}

function splitIntoSentences(fileName, callback){
    // const splitSen = fileName.split('.');
    const splitSen = fileName.split('.').map(function(sentence){
        return sentence.trim();
    }).filter(Boolean);
    
    fs.writeFileSync('splitSen.txt', splitSen.join('\n'));

    fs.appendFileSync('filenames.txt', 'splitSen.txt\n')
    console.log('Step 4 - Split file created: splitSen.txt');
    callback('splitSen.txt');
}

function sortContent(fileName, callback){
    const newFile = fs.readFileSync(fileName, 'utf-8');
    const sortText = newFile.split('\n').sort();
    fs.writeFileSync('sortText.txt', sortText.join('\n'));
    fs.appendFileSync('filenames.txt', 'sortText.txt\n');
    console.log('Step 5 - Sorted file created: sortText.txt');
    callback('sortText.txt');

}

function deleteTxtFiles(callback){
    const fileNames = fs.readFileSync('filenames.txt', 'utf-8');
    const fileList = fileNames.split('\n').filter(Boolean);
    
    fileList.forEach(function(file){
        fs.unlinkSync(file);
        console.log('Deleted:', file);
    });

    callback();
}


module.exports = { 
    readGivenFile, 
    textToUpperCase, 
    readNewFile, 
    splitIntoSentences, 
    sortContent, 
    deleteTxtFiles 
};