/*

s = [2]

for 1 <= i <= 4 do 

- Iteration 1: i = 1: PUSH[2 + i, s]; PUSH[3, s]; s = [2,3] 
- Iteration 2: i = 2: PUSH[2 + 2, s]; PUSH[4, s]; s = [2,3,4] 
- Iteration 3: i = 3: PUSH[2 + 3, s]; PUSH[5, s]; s = [2,3,4,5] 
- Iteration 4: i = 4: PUSH[2 + 4, s]; PUSH[6, s]; s = [2,3,4,5,6] 

x <- 1

- First run: x + TOP[s] ; x = 1 + 6 = 7; [2,3,4,5]
- Second run: x + TOP[s] ; x = 7 + 5 = 12; [2,3,4]
- Third run: x + TOP[s] ; x = 12 + 4 = 16; [2,3]
- Forth run: x + TOP[s] ; x = 16 + 3 = 19; [2]
- Fifth run: x + TOP[s] ; x = 19 + 2 = 21; []

x = 21



*/
