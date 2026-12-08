function capitalize(string, indices) {
	// 1. Split the string into an array of string letters
	let letters = string.split('');

	// 2.Loop through every number in the indixes array
	for (let i = 0; i <= indices.length; i++) {
		let index = indices[i];

		// 3. Check if the index actually exists inside the string
		if (index >= 0 && index < letters.length) {
			// 4. Capitalize the letter at the possition
		}
	}

	// 5. Glue the array of the letters back into a single string
	return letters.join('');
}

console.log(capitalize('abcdef', [1, 2, 5])); //'aBCdeF'
console.log(capitalize('abcdef', [1, 2, 5, 100])); // 'aBCdeF'
console.log(capitalize('codewars', [1, 3, 5, 50])); // 'cOdEwArs'
