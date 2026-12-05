function capitalize(string, indices) {
	for (let i = 0; i < string.length; i++) {
		console.log(string[i]);
	}
}

console.log(capitalize('abcdef', [1, 2, 5])); //'aBCdeF'
console.log(capitalize('abcdef', [1, 2, 5, 100])); // 'aBCdeF'
console.log(capitalize('codewars', [1, 3, 5, 50])); // 'cOdEwArs'

/* 
congruence notation a≡b 
The notation a ≡ b (mod k) is read as "a is congruent to  b modulo k"
The notation a ≡ b (mod k) is read as "a is congruent to b modulo k"
"a is congrunet to b modulo k"
It means that that the integers a and b are equivalent in modul k system because they land on the exact same spot after wrapping around k
It means that the integers a and b are equivalalen in modulo k system because they land on the exact same spot after wrapping around k
It means that the integers a and b are equivalent in modulo system k because they land on the exact same spot after wrapping around k
*/
