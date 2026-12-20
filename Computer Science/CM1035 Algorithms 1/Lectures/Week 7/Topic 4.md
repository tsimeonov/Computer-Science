### Topic 4: Data Structures and searching

1. Abstract vs. Concrete Data Structures
   - Abstract Data Structure (ADT): Defines what operations you can perform and the rules they follow, without specifying how the data is stored in memory. Examples include a Queue (FIFO: add at back, remove from front) or a Stack (LIFO).
   - Concrete Data Structure: The actual, physical memory layout used to implement an ADT. Examples include arrays, dynamic arrays, and linked lists.
2. Implementing ADTs with Arrays vs. Linked Lists

The same abstract data structure (like a List, Stack, or Queue) can be built using different concrete structures:

- Arrays / Dynamic Arrays: Store elements side-by-side in one contiguous block of memory.
  - Best for: Instant $O(1)$ access by index and pushing/popping at the end.
  - Trade-off: Adding/removing at the front or middle is slow ($O(n)$) because elements must shift; fixed-size arrays cannot grow, and dynamic arrays must occasionally copy everything to a bigger block when full.
- Linked Lists: Store elements in separate nodes, where each node holds a value and a pointer to the next node in the chain.
  - Best for: Growing and shrinking dynamically without reallocating/copying, and inserting/removing at the front (or a known position) in $O(1)$ time by just updating pointers.
  - Trade-off: No direct index access—reaching the $i$-th item requires walking the chain from the start ($O(n)$).

3. Linear Search Algorithm

Linear search finds a target value in a collection by checking elements one by one from start to finish until it either finds a match or reaches the end.

- Requirement: Works on unsorted or sorted data (both arrays and linked lists).
- Time Complexity:
  - Best case: $O(1)$ (target is the first element).
  - Worst / average case: $O(n)$ (target is at the end or not present).
