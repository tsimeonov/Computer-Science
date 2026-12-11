#### 1. Angles and units: Degrees vs Radians

An angle measures how much you turn from one straight line to another around a corner point (called the vertex). There are two common ways to measure that turn:

Degrees ($^\circ$)

- A full circle is split into 360 equal slices, so one full turn = 360$^\circ$
- Half a turn (a straight line) = 180$^\circ$
- A quarter turn (a square corner / right angle) = 90$^\circ$

Radians (rad)

- Instead of an arbitrary number like 360, radians measure an angle using the radius of a circle
- Imagine taking a piece of string equal to the circle's radius (r) and laying it along the curved outer edge of the circle. The angle formed by that arc is 1 radian (about 57.3$^\circ$)
- Because a circle's full circumference is $2\pi r$, it takes $2\pi$ radii to go all the way arounf a circle. Therefore:

$$\text{Full circle}=360^\circ=2\pi \text{ radians}$$
$$\text{Half circle}=180^\circ=\pi \text{ radians}$$

How to convert between Degrees and Radians

Because $180^\circ = \pi\text{ radians}$, you can switch back and forth using a simple ratio:

- Degrees $\rightarrow$ Radians: Multiply by $\frac{\pi}{180}$ (putting $\pi$ on top because you want radians).
  - Example: Convert $60^\circ$ to radians:

  $$60^\circ \times \frac{\pi}{180} = \frac{60\pi}{180} = \frac{\pi}{3}\text{ rad}$$

- Radians $\rightarrow$ Degrees: Multiply by $\frac{180}{\pi}$ (putting $180$ on top so the $\pi$ cancels out).
  - Example: Convert $\frac{\pi}{4}\text{ rad}$ to degrees:

$$\frac{\pi}{4} \times \frac{180}{\pi} = \frac{180}{4} = 45^\circ$$

|   Common angle   |   Degrees   |    Radiands     |
| :--------------: | :---------: | :-------------: |
|   Quarter turn   | $90^\circ$  | $\frac{\pi}{2}$ |
|  One-sixth turn  | $60^\circ$  | $\frac{\pi}{3}$ |
|  One-eight turn  | $45^\circ$  | $\frac{\pi}{4}$ |
| One-twelfth turn | $30^\circ$  | $\frac{\pi}{6}$ |
|    Half turn     | $180^\circ$ |      $\pi$      |

#### 2. Basic Triangle Properties & Right-Triangle Trigonometry

Core Properties of Every Triangle

1. Angles always add up to $180^\circ$ (or $\pi\text{ rad}$): If you know two angles in any triangle, the third is always $180^\circ - (\text{angle } 1 + \text{angle } 2)$.
2. Sides match angles: The longest side is always directly across from the largest angle, and the shortest side is across from the smallest angle.

Right-Angled Triangles (Triangles with one $90^\circ$ corner)
In a right-angled triangle, we name the three sides relative to a chosen acute angle $\theta$ (theta):

- Hypotenuse ($\text{H}$): The longest side, always directly across from the $90^\circ$ right angle.- Opposite ($\text{O}$): The side directly across from your chosen angle $\theta$.
- Adjacent ($\text{A}$): The side right next to angle $\theta$ (that isn't the hypotenuse).The

Three Basic Trigonometric Ratios (SOH-CAH-TOA)

If you keep the angles of a right triangle the same and scale the triangle up or down, the ratios between its sides never change. Those three ratios are sine ($\sin$), cosine ($\cos$), and tangent ($\tan$):

- $\sin(\theta) = \frac{\text{Opposite}}{\text{Hypotenuse}}$ (Sine = Opposite / Hypotenuse)
- $\cos(\theta) = \frac{\text{Adjacent}}{\text{Hypotenuse}}$ (Cosine = Adjacent / Hypotenuse)
- $\tan(\theta) = \frac{\text{Opposite}}{\text{Adjacent}}$ (Tangent = Opposite / Adjacent)

Two Key Derived Identities

From those three definitions and the Pythagorean theorem ($\text{O}^2 + \text{A}^2 = \text{H}^2$), we get two fundamental rules:

1. Tangent in terms of Sine and Cosine:

$$\tan(\theta) = \frac{\sin(\theta)}{\cos(\theta)}$$

(Why? Because $\frac{\text{O}/\text{H}}{\text{A}/\text{H}} = \frac{\text{O}}{\text{A}}$.)

2. The Pythagorean Identity:

$$\sin^2(\theta) + \cos^2(\theta) = 1$$

(Why? Dividing $\text{O}^2 + \text{A}^2 = \text{H}^2$ by $\text{H}^2$ gives $\left(\frac{\text{O}}{\text{H}}\right)^2 + \left(\frac{\text{A}}{\text{H}}\right)^2 = 1$.)

3. Solving Any Triangle: The Sine and Cosine Rules

SOH-CAH-TOA only works on right-angled triangles. When a triangle does not have a $90^\circ$ angle, we label its angles with capital letters ($A, B, C$) and the sides directly opposite each angle with matching lowercase letters ($a, b, c$), then use the Sine Rule or Cosine Rule.

The Sine Rule (Law of Sines)
The ratio of any side length to the sine of its opposite angle is constant across the whole triangle:

$$\frac{a}{\sin(A)} = \frac{b}{\sin(B)} = \frac{c}{\sin(C)}$$

- When to use it: When you already know one complete opposite pair (an angle and the side directly across from it), plus one other side or angle.
- Beginner Example: Suppose angle $A = 30^\circ$, its opposite side $a = 10$, and angle $B = 45^\circ$. Find side $b$:
  1. Set up the matching pairs:
     $$\frac{10}{\sin(30^\circ)} = \frac{b}{\sin(45^\circ)}$$
  2. Solve for $b$ using $\sin(30^\circ) = 0.5$ and $\sin(45^\circ) \approx 0.707$:

  $$\frac{10}{0.5} = \frac{b}{0.707} \implies 20 = \frac{b}{0.707} \implies b \approx 14.14$$

The Cosine Rule (Law of Cosines)

This is a generalized version of the Pythagorean theorem ($c^2 = a^2 + b^2$) with an adjustment term for non-$90^\circ$ angles:

$$c^2 = a^2 + b^2 - 2ab\cos(C)$$

(Notice that if $C = 90^\circ$, $\cos(90^\circ) = 0$, so the extra term disappears and you get $c^2 = a^2 + b^2$.)

- When to use it: When you cannot form an opposite pair—specifically:

1. SAS (Side-Angle-Side): You know two sides ($a, b$) and the pinched angle between them ($C$), and want the third side ($c$).
2. SSS (Side-Side-Side): You know all three sides ($a, b, c$) and want to find an angle ($C$).

- Beginner Example: Suppose side $a = 5$, side $b = 8$, and the angle between them is $C = 60^\circ$. Find side $c$:

1. Plug values into the formula (knowing $\cos(60^\circ) = 0.5$):

$$c^2 = 5^2 + 8^2 - 2(5)(8)\cos(60^\circ)$$
$$c^2 = 25 + 64 - 80(0.5)$$
$$c^2 = 89 - 40 = 49$$

2. Take the square root:

$$c = \sqrt{49} = 7$$

Quick Decision Guide for Any Triangle Problem

1. Is there a $90^\circ$ right angle? Use SOH-CAH-TOA or $a^2 + b^2 = c^2$.
2. No $90^\circ$ angle, and you have a known angle-side opposite pair? Use the Sine Rule.
3. No $90^\circ$ angle, and you have two sides with the angle between them (or all three sides)? Use the Cosine Rule.
