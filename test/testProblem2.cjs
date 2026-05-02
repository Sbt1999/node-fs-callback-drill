const { readGivenFile, textToUpperCase, readNewFile, splitIntoSentences, sortContent, deleteTxtFiles } = 
require('../problem2.cjs');


readGivenFile('../lipsum_1.txt', function(content){
    textToUpperCase(content, function(upperFile){
        readNewFile(upperFile, function(lowerContent){
            splitIntoSentences(lowerContent, function(splitFile){
                sortContent(splitFile, function(sortedFile){
                    deleteTxtFiles(function(){
                        console.log('All Done!')
                    })
                })
            })
        })
    })
})