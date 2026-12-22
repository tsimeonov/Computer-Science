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
head vs dequeue!

head only peaks at and returns the front element without modifying the queue
dequeue! bothe returns and removes the front element

head only peaks at and returns without modifying the queue
dequeue! both returns and removes the element from the queue

head only reurns the front element from the queue
dequeue! both returns and removes the front element from the queue

head returns the front element from the queue
dequeue! both removes and returns the element











*/
