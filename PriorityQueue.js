class PriorityQueue {
    constructor() {
        this.heap = [];
    }

    getLength() {
        return this.heap.length;
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    getParentIndex(index) {
        return Math.floor((index - 1) / 2);
    }

    getLeftChildIndex(index) {
        return 2 * index + 1;
    }

    getRightChildIndex(index) {
        return 2 * index + 2;
    }

    swap(i, j) {
        const temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
        this.heap[i].index = i;
        this.heap[j].index = j;
    }

    push(entry) {
        entry.index = this.heap.length;
        this.heap.push(entry);
        this.bubbleUp(this.heap.length - 1);
    }

    bubbleUp(index) {
        while (index > 0) {
            const parentIndex = this.getParentIndex(index);
            if (this.heap[parentIndex].dist <= this.heap[index].dist) break;
            this.swap(index, parentIndex);
            index = parentIndex;
        }
    }

    pop() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();

        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heap[0].index = 0;
        this.bubbleDown(0);
        min.index = -1;
        return min;
    }

    bubbleDown(index) {
        while (true) {
            let minIndex = index;
            const leftChild = this.getLeftChildIndex(index);
            const rightChild = this.getRightChildIndex(index);

            if (leftChild < this.heap.length && this.heap[leftChild].dist < this.heap[minIndex].dist) minIndex = leftChild;
            if (rightChild < this.heap.length && this.heap[rightChild].dist < this.heap[minIndex].dist) minIndex = rightChild;
            if (minIndex === index) break;

            this.swap(index, minIndex);
            index = minIndex;
        }
    }
}

module.exports = PriorityQueue;