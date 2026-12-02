/**
 * @param {string} word
 * @param {character} ch
 * @return {string}
 */
var reversePrefix = function(word, ch) {
    let arr=word.split("")
    let firstocc=arr.indexOf(ch)
    let result= arr.slice(0,firstocc
    +1).reverse().join("")
    let remaining=arr.slice(firstocc+1).join("")
    return result+remaining
};