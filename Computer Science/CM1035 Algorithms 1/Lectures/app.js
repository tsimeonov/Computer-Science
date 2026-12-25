/*
new stack s 

[2]

for 1 <= i <= 4 do

- Iteration 1: i = 1: PUSH[2+i, s]: PUSH[2+1, s]: [2,3]
- Iteration 2: i = 2: PUSH[2+i, s]: PUSH[2+2, s]: [2,3,4]
- Iteration 3: i = 3: PUSH[2+i, s]: PUSH[2+3, s]: [2,3,4,5]
- Iteration 4: i = 4: PUSH[2+i, s]: PUSH[2+4, s]: [2,3,4,5,6]

x <- 1

While EMPTY[s] = FALSE

x <- x + TOP[s]

- Round 1: TOP[s] = 1 + 6 = 7, POP[s] -> [2,3,4,5]
- Round 2: TOP[s] = 7 + 5 = 12, POP[s] -> [2,3,4]
- Round 3: TOP[s] = 12 + 4 = 16, POP[s] -> [2,3]
- Round 4: TOP[s] = 16 + 5 = 21, POP[s] -> [2]
- Round 5: TOP[s] = 21 + 6 = 27, POP[s] -> [] // Stack is empty stop the loop


x ends on 21



*/
