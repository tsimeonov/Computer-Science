/*
queue q 

[2]

for 1 <= i <= 4 do 

- Iteration 1: i = 1:
 - ENQUEUE[i * HEAD[q]] => 1 * 2 = 2
 - DEQUEUE[q] = [2,2] = 2 

- Iteration 2: i = 2:
 - ENQUEUE[i * HEAD[q]] => 2 * 2 = 4
 - DEQUEUE[q] = [2,4] = [4]

 - Iteration 3: i = 3:
 - ENQUEUE[i * HEAD[q]] => 3 * 4 = 12
 - DEQUEUE[q] = [4,12] = 12
 
 - Iteration 4: i = 4:
 - ENQUEUE[i * HEAD[q]] => 4 * 12 = 48
 - DEQUEUE[q] = [12, 48] = 48

 x = 48


*/
