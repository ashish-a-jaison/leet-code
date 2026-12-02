/**
 * @param {string} text
 * @param {string} brokenLetters
 * @return {number}
 */
var canBeTypedWords = function(text, brokenLetters) {
let words=text.split(" ")

return words.filter(word=>![...brokenLetters].some(letter=>word.includes(letter))).length
};
