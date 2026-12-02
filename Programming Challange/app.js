function capitalize(string, indices) {
	for (let i = 0; i < string.length; i++) {
		console.log(string[i]);
	}
}

console.log(capitalize('abcdef', [1, 2, 5])); //'aBCdeF'
console.log(capitalize('abcdef', [1, 2, 5, 100])); // 'aBCdeF'
console.log(capitalize('codewars', [1, 3, 5, 50])); // 'cOdEwArs'

/* 
Given a string of lowercase letters and an array of integer indices, 
capitalize all letters at the given indices. If an index 
is beyond the string, it should be ignored.
*/

/*

*/
