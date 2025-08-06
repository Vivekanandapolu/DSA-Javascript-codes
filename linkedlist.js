class NewNode {
  constructor(val) {
    this.value = val;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  createNodeAtEnd(value) {
    const newNode = new NewNode(value);
    if (this.head === null) {
      this.head = newNode;
    } else {
      let currentNode = this.head;
      while (currentNode.next != null) {
        currentNode = currentNode.next;
      }
      currentNode.next = newNode;
    }
  }

  printList() {
    let current = this.head;
    let result = "";
    while (current !== null) {
      result += current.value + " -> ";
      current = current.next;
    }
    console.log(result + "null");
  }
}

const list = new LinkedList();
list.createNodeAtEnd(10);
list.createNodeAtEnd(20);
list.createNodeAtEnd(30);
list.printList();
