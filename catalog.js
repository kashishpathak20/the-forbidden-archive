export const catalog = {
  memory: {
    eyebrow: 'VOLUME I / SPECIMEN 01',
    title: 'Memory & <em>Address</em>',
    intro: 'A field study of how information occupies memory. Inspect array cells, trace indices and understand the relationship between logical position and physical address.',
    modules: [
      ['Memory Lab','Explore contiguous memory, indexed cells and element layout.'],
      ['Address Engine','Calculate array element addresses from base address, index and element size.'],
      ['Insert / Delete / Search','Modify an array, locate a value and watch elements shift.'],
      ['Mission Mode','Solve guided memory and array challenges.']
    ]
  },
  sorting: {
    eyebrow: 'VOLUME I / SPECIMEN 02',
    title: 'Sorting <em>Experiments</em>',
    intro: 'Seven sorting procedures, documented as repeatable experiments. Each should expose comparisons, swaps, pivots, passes and the changing state of the array.',
    modules: [
      ['Selection Sort','Select the smallest remaining value and place it.'],
      ['Bubble Sort','Compare adjacent values and bubble larger values forward.'],
      ['Insertion Sort','Grow a sorted prefix by inserting each new value.'],
      ['Quick Sort','Partition around a pivot and recursively sort partitions.'],
      ['Merge Sort','Divide, sort and merge ordered halves.'],
      ['Shell Sort','Use diminishing gaps to move values toward their final positions.'],
      ['Radix Sort','Sort integers digit by digit using stable buckets.']
    ]
  },
  linear: {
    eyebrow: 'VOLUME II / SPECIMEN 03',
    title: 'Linear <em>Specimens</em>',
    intro: 'Follow the links between nodes. Compare array-backed and pointer-backed implementations, then inspect how insertion, deletion and traversal change a structure.',
    modules: [
      ['Stack','Array and linked-list versions · Push, pop, peek.'],
      ['Queue','Array and linked-list versions · Enqueue, dequeue, front.'],
      ['Singly Linked List','Insert, delete, search and traverse.'],
      ['Doubly Linked List','Forward and backward links, insertion and deletion.'],
      ['Circular Linked List','Tail reconnects to head · insertion, deletion and traversal.']
    ]
  },
  trees: {
    eyebrow: 'VOLUME II / SPECIMEN 04',
    title: 'The <em>Tree Room</em>',
    intro: 'Study hierarchical structures, ordering rules and balancing. The tree canvas should reveal every comparison, branch choice, rotation and split.',
    modules: [
      ['Binary Search Tree','Insert, search, delete and inorder / preorder / postorder traversal.'],
      ['AVL Tree','Balance factors and LL, RR, LR and RL rotations.'],
      ['B-Tree','Multi-key nodes, child selection, splitting, borrowing and merging.']
    ]
  },
  heap: {
    eyebrow: 'VOLUME II / SPECIMEN 05',
    title: 'Heap <em>Mechanics</em>',
    intro: 'Investigate complete binary trees and priority ordering. Keep the tree view and array representation synchronized.',
    modules: [
      ['Min Heap','Parent is no greater than its children.'],
      ['Max Heap','Parent is no smaller than its children.'],
      ['Heap Operations','Insert, peek, extract root and heapify.'],
      ['Heap Sort','Build a heap, repeatedly extract and animate the sorted result.']
    ]
  },
  hashing: {
    eyebrow: 'VOLUME II / SPECIMEN 06',
    title: 'Hashing & <em>Collision</em>',
    intro: 'Observe how keys are mapped to table indices, why collisions occur and how collision-resolution strategies preserve access to stored values.',
    modules: [
      ['Hash Function','Calculate an index from a key.'],
      ['Separate Chaining','Store colliding keys in a bucket sequence.'],
      ['Linear Probing','Probe subsequent slots and handle deleted-slot markers.'],
      ['Load Factor','Inspect occupancy and its effect on expected performance.']
    ]
  }
};
