class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  push(val) {
    let newnode = new Node(val);
    if (this.head === null) {
      this.head = newnode;
      this.tail = this.head;
    } else {
      this.tail.next = newnode;
      this.tail = newnode;
    }

    this.length += 1;
    return this;
  }

  pop() {
    if (!this.head) return undefined;
    let current = this.head;
    let prev = current;
    while (current.next) {
      prev = current;
      current = current.next;
    }
    this.tail = prev;
    this.tail.next = null;
    this.length--;
    if (this.length == 0) {
      this.head = null;
      this.tail = null;
    }
    return current;
  }

  shift() {
    if (!this.head) return undefined;
    let current = this.head;
    this.head = current.next;
    this.length--;
    if (this.length === 0) {
      this.tail = null;
    }
    return this.head;
  }
  unShift(val) {
    let newnode = new Node(val);
    if (!this.head) {
      this.head = newnode;
      this.tail = this.head;
    }
    newnode.next = this.head;
    this.head = newnode;
    this.length++;
    return this;
  }

  getVal(index) {
    if (index < 0 || index >= this.length) return undefined;

    let count = 0;

    let currentHead = this.head;
    while (count !== index) {
      currentHead = currentHead.next;
      count++;
    }
    return currentHead;
  }
}

let list = new SinglyLinkedList();

list.push("Hi");

list.push("there");

list.push("hello");

// console.log(list.shift());
console.log(list.unShift("vivek"));
