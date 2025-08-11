const PriorityQueue = require('./PriorityQueue');

class DataStructureD {
    constructor() {
        this.pq = new PriorityQueue();
        this.inHeap = new Set();
        this.M = 0;
    }

    initialize(M, B) {
        this.M = M;
        this.pq = new PriorityQueue();
        this.inHeap = new Set();
    }

    insert(vertex, dist) {
        if (!this.inHeap.has(vertex)) {
            this.pq.push({ vertex, dist });
            this.inHeap.add(vertex);
        }
    }

    pull() {
        if (this.pq.isEmpty()) return { boundary: -1, vertices: null };
        
        const entry = this.pq.pop();
        this.inHeap.delete(entry.vertex);
        
        return { 
            boundary: Math.floor(entry.dist), 
            vertices: [entry.vertex] 
        };
    }

    batchPrepend(entries) {
        for (const entry of entries) {
            this.insert(entry.vertex, entry.dist);
        }
    }

    isEmpty() {
        return this.pq.isEmpty();
    }
}

module.exports = DataStructureD;