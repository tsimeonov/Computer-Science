function capitalize(string, indices) {
	// 1. Split the string into an array of single letters
	// Example: "abcdef" becomes ["a", "b", "c", "d" ,"e", "f"]
	let letters = string.split('');

	// 2. Loop through every number in the indices array
	for (let i = 0; i <= indices.length; i++) {
		let index = indices[i];

		// 3. Check if the index actually exists inside the stirng
		if (index >= 0 && index < letters.length) {
			// 4. Capitalize the letter at that possition
			letters[index] = letters[index].toUpperCase();
		}
	}

	// 5. Glue the array of letters back into a single string
	return letters.join('');
}

console.log(capitalize('abcdef', [1, 2, 5])); //'aBCdeF'
console.log(capitalize('abcdef', [1, 2, 5, 100])); // 'aBCdeF'
console.log(capitalize('codewars', [1, 3, 5, 50])); // 'cOdEwArs'

/*

Stack follows LIFO first first out

- new Stack s -> [] (empty stack)
- Push[2,s] -> [2]
- Push[4,s] -> [2,4]
- Pop[s] -> removing 4 -> [2]
- Pop[s] -> removing 2 -> [] empty stack
- x <- Top[s] -> x is assigned nothing / null (since the stack is empty)
- x <- Empty[s] - overwrites x with True, because x is empty













*/
