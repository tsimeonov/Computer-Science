#### Modular Arithmetic - Summative quiz

#### 1. Find 11 in modulo 18

Answer:

$11 \bmod 18 = \mathbf{11}$

In modulo $18$, the allowed residue set is $\{0, 1, 2, \dots, 17\}$. Because $11$ is already a non-negative integer smaller than $18$, it stays as itself:

$11 = 0 \times 18 + \mathbf{11}$

---

#### 2. Perform the addition 281 + 154, gice your anwer in modulo 29

Answer:

$(281 + 154) \bmod 29 = \mathbf{0}$

Add first, then reduceA

1. Add the integers: $281 + 154 = 435$.
2. Divide by $29$: $435 = 15 \times 29 + \mathbf{0}$.

---

#### 3. Calculate 721 x 53, give your answer in modulo 255

Solution:

$(721 \times 53) \bmod 255 = \mathbf{218}$

Multiply first, then reduce

- Multiply the integers: $721 \times 53 = 38213$.
- Divide by $255$: $38213 = 149 \times 255 + \mathbf{218}$.

---

#### 4. Calculate the multiplicative inverse of 1 in modulo 11

Solution:

The multiplicative inverse of $1$ in modulo $11$ is 1.

What "Multiplicative Inverse" Means

In regular math, the multiplicative inverse of a number is what you multiply it by to get $1$ (for example, $5 \times \frac{1}{5} = 1$).

In modulo 11, fractions are not allowed—you can only use whole numbers from the allowed set
$\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$. So you are looking for a whole number $x$ from that list such that:

$(1 \times x) \bmod 11 = 1$

In plain words: "What number $x$ can I multiply $1$ by so that, after dividing by $11$, the remainder is $1$?"

---

#### 5. Calculate the multiplicative inverse of 4 in modulo 5

Solution:

The multiplicative inverse of $4$ in modulo $5$ is 4.

1. Set Up the Goal

In modulo 5, we can only use whole numbers from the allowed residue set $\{0, 1, 2, 3, 4\}$. We are looking for a number $x$ from that set such that:

$(4 \times x) \bmod 5 = 1$

In plain words: "What whole number $x$ can I multiply $4$ by so that, after dividing by $5$, the remainder is $1$?"

2. Test Each Option from $\{0, 1, 2, 3, 4\}$

- Try $x = 0$: $4 \times 0 = 0 \implies 0 \bmod 5 = 0$
- Try $x = 1$: $4 \times 1 = 4 \implies 4 \bmod 5 = 4$
- Try $x = 2$: $4 \times 2 = 8 \implies 8 = 1 \times 5 + 3 \implies 8 \bmod 5 = 3$
- Try $x = 3$: $4 \times 3 = 12 \implies 12 = 2 \times 5 + 2 \implies 12 \bmod 5 = 2$
- Try $x = 4$: $4 \times 4 = 16 \implies 16 = 3 \times 5 + \mathbf{1} \implies 16 \bmod 5 = \mathbf{1}$

---
