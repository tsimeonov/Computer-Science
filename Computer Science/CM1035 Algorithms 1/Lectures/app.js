/*

New queue q 

q = [2]

for 1 <= i <= 4 do

Iteration 1: i = 1
- ENQUEUE[1 * HEAD[q]] = 1 * 2 = 2 // QUEUE[2,2]
- DEQUEUE[q] => removes the front 2 // [2]

Iteration 2: i = 2
- ENQUEUE[2 * HEAD[q]] = 2 * 2 = 4 // QUEUE[2,4]
- DEQUEUE[q] => removes the front 2 // [4]

Iteration 3: i = 3
- ENQUEUE[3 * HEAD[q]] = 3 * 4 = 12 // QUEUE[4,12]
- DEQUEUE[q] => removes the front 2 // [12]

Iteration 4: i = 4
- ENQUEUE[4 * HEAD[q]] = 4 * 12 = 48 // QUEUE[12,48]
- DEQUEUE[q] => removes the front 12 // [48]




*/
