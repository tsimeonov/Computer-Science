function capitalize(string, indices) {
	for (let i = 0; i < string.length; i++) {
		console.log(string[i]);
	}
}

console.log(capitalize('abcdef', [1, 2, 5])); //'aBCdeF'
console.log(capitalize('abcdef', [1, 2, 5, 100])); // 'aBCdeF'
console.log(capitalize('codewars', [1, 3, 5, 50])); // 'cOdEwArs'

/* 
Arithmetic progression vs geometric progression

Arithemtic progression - subract consecutive terms a2-a1.
If the difference d is consistent it's an ap

Geometric progression - divide consecutive terms a2/a1
If the ration is consistent its an gp

Arithmetic progression - subtract the consecutive terms a2-a1
if the difference d is consistent it's an ap

Geometric progression - divide the consecutive terms a2/a1
If the ratio r is consistent ita' agp
*/
