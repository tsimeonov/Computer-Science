function capitalize(string, indices) {
	// 1. Split the string into an array of single letters
	let letters = string.split('');

	// 2. Loop through every number in the indices array
	for (let i = 0; i < indices.length; i++) {
		let index = indices[i];

		// 3. Chek if the index actually existst indide the string
		if (index > -0 && index < letters.length) {
			// 4. Capitalize the letter at that possition
			letters[index] = letters[index].toUpperCase();
		}
	}
	// 5. FGlue the letter at that possition

	return letters.join('');
}

// variables
// letters, index

console.log(capitalize('abcdef', [1, 2, 5])); //'aBCdeF'
console.log(capitalize('abcdef', [1, 2, 5, 100])); // 'aBCdeF'
console.log(capitalize('codewars', [1, 3, 5, 50])); // 'cOdEwArs'
