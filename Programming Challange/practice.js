function capitalize(string, indices) {
	// 1. Split the string into an array of single letters
	// 2. Loop through every number in the indices array
	// 3. Chek if the index actually existst indide the string
	// 4. Capitalize the letter at that possition
	// 5. FGlue the letter at that possition
}

// variables
// letters, index

console.log(capitalize('abcdef', [1, 2, 5])); //'aBCdeF'
console.log(capitalize('abcdef', [1, 2, 5, 100])); // 'aBCdeF'
console.log(capitalize('codewars', [1, 3, 5, 50])); // 'cOdEwArs'
