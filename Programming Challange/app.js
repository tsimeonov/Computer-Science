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
- new Stack[s] = []
- Push[2,s] = [2]
- for 3 ≤ i < 10 do	
	- Pop[s]
	- Push[i,s]
		- for i = 3; Pop[s] = []; Push[3,s] = 3
		- for i = 4; Pop[s] = []; Push[4,s] = 4
		- for i = 5; Pop[s] = []; Push[5,s] = 5
		- for i = 6; Pop[s] = []; Push[6,s] = 6
		- for i = 7; Pop[s] = []; Push[7,s] = 7
		- for i = 8; Pop[s] = []; Push[8,s] = 8
		- for i = 9; Pop[s] = []; Push[9,s] = 9
- x <- Top[s]; Assign the top element of the stack, which is 9











*/
