const PriorityQueue = require('./PriorityQueue');
const DataStructureD = require('./DataStructureD');

class Graph {
    constructor(n) {
        this.N = n;
        this.edges = [];
        this.adj = {};
        for (let i = 0; i < n; i++) this.adj[i] = [];
    }

    addEdge(u, v, weight) {
        this.edges.push({ u, v, weight });
        this.adj[u].push({ u, v, weight });
    }

    addUndirectedEdge(u, v, weight) {
        this.addEdge(u, v, weight);
        this.addEdge(v, u, weight);
    }
}

function baseCase(B, S, graph, dist) {
    const pq = new PriorityQueue();
    const inHeap = new Set();

    for (const s of S) {
        pq.push({ vertex: s, dist: dist[s] });
        inHeap.add(s);
    }

    const U = [];

    while (!pq.isEmpty()) {
        const entry = pq.pop();
        const u = entry.vertex;
        inHeap.delete(u);

        if (dist[u] >= B) break;

        U.push(u);

        for (const edge of graph.adj[u] || []) {
            const v = edge.v;
            const newDist = dist[u] + edge.weight;

            if (newDist < dist[v]) {
                dist[v] = newDist;
                if (!inHeap.has(v) && newDist < B) {
                    pq.push({ vertex: v, dist: newDist });
                    inHeap.add(v);
                }
            }
        }
    }

    let Bp = B;
    for (const u of U) {
        if (dist[u] < Bp) Bp = Math.floor(dist[u]);
    }

    return { boundary: Bp, vertices: U };
}

function findPivots(B, graph, dist) {
    const P = [];
    const W = {};

    for (let v = 0; v < graph.N; v++) {
        if (dist[v] < B / 2 && dist[v] > 0) P.push(v);
        if (dist[v] < B) W[v] = dist[v];
    }

    return { pivots: P, withinBoundary: W };
}

function BMSSP(l, B, S, graph, dist = null) {
    if (!dist) {
        dist = {};
        for (let i = 0; i < graph.N; i++) dist[i] = Infinity;
        for (const s of S) dist[s] = 0;
    }

    if (l === 0) return baseCase(B, S, graph, dist);

    const { pivots: P, withinBoundary: W } = findPivots(B, graph, dist);

    if (P.length === 0) return baseCase(B, S, graph, dist);

    const D = new DataStructureD();
    const M = Math.pow(2, l - 1);
    D.initialize(M, B);

    for (const x of P) {
        if (dist[x] !== undefined) D.insert(x, dist[x]);
    }

    const U = [];
    const k = Math.pow(2, l);

    while (U.length < k && !D.isEmpty()) {
        const { boundary: Bi, vertices: Si } = D.pull();
        const { boundary: Bip, vertices: Ui } = BMSSP(l - 1, Bi, Si, graph, dist);
        U.push(...Ui);

        const K = [];

        for (const u of Ui) {
            for (const edge of graph.adj[u] || []) {
                const v = edge.v;
                const newDist = dist[u] + edge.weight;

                if (newDist <= dist[v]) {
                    dist[v] = newDist;

                    if (newDist >= Bi && newDist < B) {
                        D.insert(v, newDist);
                    } else if (newDist <= Bip && newDist < Bi) {
                        K.push({ vertex: v, dist: newDist });
                    }
                }
            }
        }

        const toAdd = [...K];
        for (const s of S) {
            if (dist[s] >= Bip && dist[s] < Bi) {
                toAdd.push({ vertex: s, dist: dist[s] });
            }
        }
        D.batchPrepend(toAdd);
    }

    let Bp = B;
    if (U.length > 0) {
        let minBi = B;
        for (const u of U) {
            if (dist[u] < minBi) minBi = Math.floor(dist[u]);
        }
        if (minBi < Bp) Bp = minBi;
    }

    for (const [v, wDist] of Object.entries(W)) {
        if (wDist < Bp) U.push(parseInt(v));
    }

    return { boundary: Bp, vertices: U };
}

module.exports = { Graph, BMSSP, baseCase };