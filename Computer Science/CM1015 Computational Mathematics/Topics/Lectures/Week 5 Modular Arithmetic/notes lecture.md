### Week 5 and 6 notes

#### Introduction to modular numbers

**Modular arithmetic** (often called "clock arithmetic") is a system of arithmetic for integers where numbers **wrap around** once they reach a certain fixed value, called the **modulus** ($k$).

##### 1. The Core Idea: The Clock Analogy

In regular arithmetic, numbers go on forever ($1, 2, 3, \dots, 12, 13, 14, \dots$). In modular arithmetic, numbers loop in a circle:

- On a standard 12-hour clock, if it is **10:00** and you add **6 hours**, you don't get 16:00—you wrap past 12 and land on **4:00**.
- The only difference between a real clock and **modulo 12 ($\bmod 12$)** is that a real clock uses **12**, whereas modular arithmetic uses **$0$** instead.

##### 2. The Allowed Set of Numbers ($\bmod k$)

When working in **$\bmod k$**, every result must be mapped into the finite set of remainders from **$0$ up to $k - 1$**:

$$\{0, 1, 2, \dots, k - 1\}$$

- **$\bmod 12$:** Only $\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11\}$ are allowed.
- **$\bmod 5$:** Only $\{0, 1, 2, 3, 4\}$ are allowed.
- No negative numbers and no numbers $\ge k$ are allowed as final answers.

##### 3. Equivalence (Congruence): $a \equiv b \pmod k$

Two integers $a$ and $b$ are **equivalent** (or _congruent_) modulo $k$ if they land on the exact same spot after wrapping around. For example, $10$, $22$, and $34$ are all equivalent $\bmod 12$ because adding multiples of $12$ brings you right back to $10$.

There are **two ways** to check if $a \equiv b \pmod k$:

1. **Same Remainder:** When divided by $k$, both numbers leave the exact same remainder $r$ ($a = nk + r$ and $b = mk + r$):

- $34 = (2 \times 12) + \mathbf{10}$
- $22 = (1 \times 12) + \mathbf{10}$
- $10 = (0 \times 12) + \mathbf{10}$
  Because they all share the remainder **$10$**, $34 \equiv 22 \equiv 10 \pmod{12}$.

2. **Difference is a Multiple of $k$:** Subtracting $a - b$ produces an exact multiple of $k$:

- $34 - 10 = 24$ (which is $2 \times 12$)
- $22 - 10 = 12$ (which is $1 \times 12$)

##### 4. Handling Negative Numbers

Because the final answer must be a positive remainder between $0$ and $k - 1$, you cannot leave a negative remainder. Instead, step **down** to the nearest multiple of $k$ below the negative number, and count **up** to see what you add:

- **Example 1: Find $-17 \bmod 12$**

1. Go to the nearest multiple of $12$ _below_ $-17$, which is $-24$ ($-2 \times 12$).
2. Ask: _"What do I add to $-24$ to reach $-17$?"_ $\rightarrow$ **$+7$**.
3. So, $-17 = (-2 \times 12) + 7 \implies -17 \equiv \mathbf{7} \pmod{12}$.

- **Example 2: Find $-39 \bmod 12$**

1. Nearest multiple of $12$ below $-39$ is $-48$ ($-4 \times 12$).
2. $-48 + \mathbf{9} = -39 \implies -39 \equiv \mathbf{9} \pmod{12}$.

_(Quick shortcut: You can also just keep adding the modulus $k$ to a negative number until it lands inside $\{0, \dots, k-1\}$, e.g., $-17 + 12 = -5$, then $-5 + 12 = \mathbf{7}$.)_

---

#### Introduction to modular arithmetic

**Modular arithmetic** is a system of arithmetic for integers where numbers **wrap around** once they reach a certain fixed value, called the **modulus** ($k$).

While _modular numbers_ introduce the basic idea of clock wrap-around and remainders, **modular arithmetic** focuses on the formal mathematical rules, properties, and how you perform operations inside that system.

##### 1. The Core Rules of a Modulo $k$ System

When you work in **$\bmod k$**:

- **The Residue Set:** You are only allowed to use the integers from **$0$ to $k - 1$**:

$$\{0, 1, 2, \dots, k - 1\}$$

- **Wrap-Around Rule:** Any calculation that goes above $k - 1$ or below $0$ wraps back into this set by taking the **remainder** after dividing by $k$.

##### 2. Formal Definition of Equivalence ($a \equiv b \pmod k$)

The symbol $\equiv$ means **"is congruent to"** (or equivalent to). Two integers $a$ and $b$ are congruent modulo $k$ if and only if they satisfy either of these two equivalent conditions:

1. **Identical Remainders:** Both can be written as a multiple of $k$ plus the same remainder $r$ (where $0 \le r < k$):

$$a = nk + r \quad \text{and} \quad b = mk + r$$

_Example ($\bmod 12$):_ $27 = (2 \times 12) + \mathbf{3}$ and $15 = (1 \times 12) + \mathbf{3}$, so $27 \equiv 15 \equiv 3 \pmod{12}$. 2. **Divisible Difference:** Their difference is an exact multiple of $k$:

$$a - b = nk \quad (\text{for some integer } n)$$

_Example ($\bmod 3$):_ $8 \equiv -7 \pmod 3$ because $8 - (-7) = 15$, which is $5 \times 3$.

##### 3. Reducing Positive vs. Negative Numbers

To find the standard value of any integer in $\bmod k$:

- **Positive Numbers:** Divide by $k$ and keep the remainder.
- $23 \bmod 5$: $23 = (4 \times 5) + \mathbf{3} \implies \mathbf{3}$.

- **Negative Numbers:** Step **down** to the nearest multiple of $k$ _below_ the number, then find how much you must **add** to get back up to it (so the remainder stays positive):
- $-17 \bmod 12$: Nearest multiple below $-17$ is $-24$. Since $-24 + \mathbf{7} = -17$, $-17 \equiv \mathbf{7} \pmod{12}$.
- $-2367 \bmod 5$: Nearest multiple below $-2367$ is $-2370$. Since $-2370 + \mathbf{3} = -2367$, $-2367 \equiv \mathbf{3} \pmod{5}$.

##### 4. How Arithmetic Operations Work ($\bmod k$)

In modular arithmetic, you can either **compute first and reduce at the end**, or **reduce each number first**—you get the exact same result:

- **Addition:** $(a + b) \bmod k \equiv ((a \bmod k) + (b \bmod k)) \bmod k$
- _Example ($\bmod 12$):_ $10 + 8 = 18 \equiv \mathbf{6} \pmod{12}$.
- With larger numbers: $(25 + 38) \bmod 12 \equiv (1 + 2) \bmod 12 = \mathbf{3}$ (same as $63 \bmod 12 = 3$).

- **Subtraction:** $(a - b) \bmod k \equiv ((a \bmod k) - (b \bmod k)) \bmod k$
- _Example ($\bmod 12$):_ $4 - 9 = -5$. Add $12$ to wrap back into the positive set: $-5 + 12 = \mathbf{7} \pmod{12}$.

- **Multiplication:** $(a \times b) \bmod k \equiv ((a \bmod k) \times (b \bmod k)) \bmod k$
- _Example ($\bmod 5$):_ $(14 \times 13) \bmod 5 \equiv (4 \times 3) \bmod 5 = 12 \bmod 5 = \mathbf{2}$.

- **Inverses (for solving equations):**
- **Additive Inverse:** The number you add to $a$ to get $0 \pmod k$ (e.g., in $\bmod 12$, the additive inverse of $5$ is **$7$** because $5 + 7 = 12 \equiv 0$).
- **Multiplicative Inverse:** The number you multiply $a$ by to get $1 \pmod k$ (e.g., in $\bmod 5$, the multiplicative inverse of $3$ is **$2$** because $3 \times 2 = 6 \equiv 1$).

---

#### Operations with corgruent numbers

In modular arithmetic, **congruent numbers** behave just like equal numbers when you add, subtract, or multiply them.

Suppose we are working in **$\bmod k$**, and we know two pairs of numbers are congruent:

$$a \equiv b \pmod k \quad \text{and} \quad c \equiv d \pmod k$$

This means you can **substitute** $b$ for $a$ and $d$ for $c$ at any point in addition, subtraction, or multiplication without changing the final remainder.

##### 1. Addition with Congruent Numbers

If $a \equiv b \pmod k$ and $c \equiv d \pmod k$, then:

$$a + c \equiv b + d \pmod k$$

- **Why it works:** Since $a$ and $b$ have the same remainder when divided by $k$, and $c$ and $d$ have the same remainder, adding them together produces the exact same combined remainder.
- **Example ($\bmod 12$):**
- We know $25 \equiv 1 \pmod{12}$ and $38 \equiv 2 \pmod{12}$.
- Instead of adding $25 + 38 = 63$ and dividing by $12$, swap in their smaller congruent equivalents:

$$25 + 38 \equiv 1 + 2 = 3 \pmod{12}$$

_(Check: $63 = 5 \times 12 + \mathbf{3}$, so both give $3$.)_

##### 2. Subtraction with Congruent Numbers

If $a \equiv b \pmod k$ and $c \equiv d \pmod k$, then:

$$a - c \equiv b - d \pmod k$$

- **Example ($\bmod 7$):**
- We know $16 \equiv 2 \pmod 7$ and $26 \equiv 5 \pmod 7$.
- Replace them with their simpler equivalents:

$$16 - 26 \equiv 2 - 5 = -3 \pmod 7$$

- Wrap $-3$ back into the positive set $\{0, 1, \dots, 6\}$ by adding $7$:

$$-3 + 7 = 4 \pmod 7$$

_(Check: $16 - 26 = -10$, and $-10 = (-2 \times 7) + \mathbf{4}$.)_

##### 3. Multiplication with Congruent Numbers

If $a \equiv b \pmod k$ and $c \equiv d \pmod k$, then:

$$a \times c \equiv b \times d \pmod k$$

- **Why it's useful:** It lets you shrink huge numbers _before_ multiplying, keeping calculations small.
- **Example ($\bmod 5$):**
- Calculate $44 \times 73 \pmod 5$.
- First reduce each number: $44 \equiv 4 \pmod 5$ and $73 \equiv 3 \pmod 5$.
- Multiply the congruent numbers instead:

$$44 \times 73 \equiv 4 \times 3 = 12 \equiv 2 \pmod 5$$

_(Check: $44 \times 73 = 3212$, which ends in $2$, leaving a remainder of $\mathbf{2}$ when divided by $5$.)_

##### 4. Powers (Repeated Multiplication)

Because powers are just repeated multiplication, if $a \equiv b \pmod k$, then for any positive integer $n$:

$$a^n \equiv b^n \pmod k$$

- **Example ($\bmod 12$):**
- Find $13^{100} \pmod{12}$.
- Since $13 \equiv 1 \pmod{12}$, replace $13$ with $1$:

$$13^{100} \equiv 1^{100} = 1 \pmod{12}$$

##### 5. Watch Out: Division Is Different!

Unlike $+$, $-$, and $\times$, **you cannot blindly divide both sides of a congruence**.

- **Counterexample ($\bmod 6$):**
- $4 \equiv 10 \pmod 6$ is true (both leave remainder $4$).
- If you divide both sides by $2$, you get $2 \equiv 5 \pmod 6$, which is **false**!

- Division only works cleanly when the number you divide by shares no common factors with the modulus $k$ (or by multiplying by a **multiplicative inverse** instead).
