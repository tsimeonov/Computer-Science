### Modular arithmetic

#### Key concepts:

- ##### Modular arithmetic

  In normal math, if it is 10:00 and you add 4 hours, you get <b>14:00</b>.
  On a 12-hour analog clock, though, there is no 14. Once the hand passes 12, it wraps back around to <b>2:00</b>.

  <br>

  In math, we write that exact clock behaviou like this:
  <br>

  $10 + 4 \equiv 2 \pmod{12}$
  <br>

- The modulus (mod 12): This is the "wrap-around" number (the size of the circle). In mod 12, the circle has 12 spots: 0,1,2,3,4,5,6,7,8,9,10,11 (mathematicians use 0 instead of 12 because 12 is the starting/reset point).
- The result is Just the Remainder: Whenever you take a big number and want to know where it lands on the circle, you just divide by the modulus and keep the remainder.

  - Example: Where does 27 land in mod 12?
  - Divide 27 by 12: It goes around the clock 2 full times (24), with 3 left over
  - So, $27\equiv3$ (mod 12)

- ##### Congruent integers

In normal math, = means two numbers are the exact same value (3 = 3).
In modular math, we use three lines ($\equiv$), which means "congruent" (or "lands on the exact same spot on the circle").

Two numbers are congruent if they give the exact same remainder when divided by the modulus:

- 3,15 and 27 are all different numbers in normal math.
- On a 12-hour clock, all three land on 3 o'clock ($3=0\times12+3$, $15=1\times12+3$ and $27=2\times12+3$).
- Therefore, we say 3,15 and 27 are congruent modulo 12:

$3\equiv15\equiv27$ (mod 12)

A quick shortcut to check if two numbers are congruent:
Subtract one from the other. If the answer divides evenly by the modulus, they are congruent.

- Are 27 and 15 congruent mod 12?
- 27 - 15 = 12. Since 12 divides evenly by 12, yes, they are congruent!

#### Learning outcomes:

- ##### Define congruence modulo an integer

Let $k$ be a positive integer ($k \ge 1$), called the modulus.
Two integers $a$ and $b$ are congruent modulo $k$, written as:

$$a \equiv b \pmod k$$

if and only if they satisfy either of two equivalent definitions:

- Definition A (Same Remainder): When divided by $k$, $a$ and $b$ leave the exact same non-negative remainder $r$ ($0 \le r < k$):

$$a = q_1 k + r \quad \text{and} \quad b = q_2 k + r$$

- Example 1 ($\text{mod } 12$): $38 \equiv 14 \pmod{12}$ because $38 = 3(12) + 2$ and $14 = 1(12) + 2$. Both leave a remainder of $2$.

- Example 2 ($\text{mod } 5$, negative integer): $-17 \equiv 8 \pmod 5$ because $-17 = -4(5) + 3$ and $8 = 1(5) + 3$. Both leave a non-negative remainder of $3$.

Definition B (Divisibility of Difference): Their difference $(a - b)$ is an exact integer multiple of $k$ (written $k \mid (a - b)$):

- $$a - b = n \cdot k \quad \text{for some integer } n \in \mathbb{Z}$$

- Example 3 ($\text{mod } 7$): $52 \equiv 17 \pmod 7$ because $52 - 17 = 35$, and $35 = 5 \times 7$ (an exact multiple of $7$).
- Example 4 ($\text{mod } 6$, negative difference): $-11 \equiv 19 \pmod 6$ because $-11 - 19 = -30$, and $-30 = -5 \times 6$ (an exact multiple of $6$).

- ##### Classify two integers as congruent

- ##### Perform operation with congruent numbers
