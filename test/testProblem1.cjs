const { createJSONfiles, deleteJSONfiles } = require('../problem1.cjs')



for (let num = 0; num < 10; num++) {

    const fileName = `file ${num}.json`;
    const dummyData = { id: num, name: `file ${num}` }


    createJSONfiles(fileName, dummyData, () => {
        console.log('created', fileName);

        deleteJSONfiles(fileName);
        console.log('deleted', fileName);
    })
}