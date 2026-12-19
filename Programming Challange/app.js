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
Head only peeks at and returs the front element without modifuing the queue
Dequeue! both returns and removes the front element

Head only peaks and returns the front element without modifying the queue
Dequeue! both returns and removes the front element

Head only peaks and returns the front elment without modifyuing the queue
Dequeue! both returns and removes the front element

Head only peaks and returns the front elements without modifying the queue
Dequeue! both returns and removes the front element

Head only peaks and returns the front element without modifying the queue
Dequeue! both returns and removes the front element

Head only returns the front element without modifying the queue
Dequeue! both returns and removes the front element from the queue 
















*/
