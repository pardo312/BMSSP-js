const { Graph, BMSSP } = require('./BMSSP');

function testCase1() {
    console.log('=== Test Case 1: Simple Linear Graph ===');
    const graph = new Graph(5);

    graph.addUndirectedEdge(0, 1, 1.0);
    graph.addUndirectedEdge(1, 2, 2.0);
    graph.addUndirectedEdge(2, 3, 1.0);
    graph.addUndirectedEdge(3, 4, 3.0);

    const S = [0];
    const B = 100;
    const l = 3;

    const dist = {};
    for (let i = 0; i < graph.N; i++) dist[i] = Infinity;
    for (const s of S) dist[s] = 0;

    const result = BMSSP(l, B, S, graph, dist);

    console.log('Boundary:', result.boundary);
    console.log('Vertices found:', result.vertices);
    console.log('Final distances:');
    for (let i = 0; i < graph.N; i++) {
        console.log(`  Vertex ${i}: ${dist[i]}`);
    }
    console.log();
}

function testCase2() {
    console.log('=== Test Case 2: Complete Graph with 4 Vertices ===');
    const graph = new Graph(4);

    graph.addUndirectedEdge(0, 1, 2.0);
    graph.addUndirectedEdge(0, 2, 3.0);
    graph.addUndirectedEdge(0, 3, 5.0);
    graph.addUndirectedEdge(1, 2, 1.0);
    graph.addUndirectedEdge(1, 3, 4.0);
    graph.addUndirectedEdge(2, 3, 2.0);

    const S = [0];
    const B = 10;
    const l = 2;

    const dist = {};
    for (let i = 0; i < graph.N; i++) dist[i] = Infinity;
    for (const s of S) dist[s] = 0;

    const result = BMSSP(l, B, S, graph, dist);

    console.log('Boundary:', result.boundary);
    console.log('Vertices found:', result.vertices);
    console.log('Final distances:');
    for (let i = 0; i < graph.N; i++) {
        console.log(`  Vertex ${i}: ${dist[i]}`);
    }
    console.log();
}

function testCase3() {
    console.log('=== Test Case 3: Star Graph (Hub and Spokes) ===');
    const graph = new Graph(7);

    graph.addUndirectedEdge(0, 1, 1.0);
    graph.addUndirectedEdge(0, 2, 2.0);
    graph.addUndirectedEdge(0, 3, 1.5);
    graph.addUndirectedEdge(0, 4, 3.0);
    graph.addUndirectedEdge(0, 5, 2.5);
    graph.addUndirectedEdge(0, 6, 4.0);

    const S = [0];
    const B = 5;
    const l = 1;

    const dist = {};
    for (let i = 0; i < graph.N; i++) dist[i] = Infinity;
    for (const s of S) dist[s] = 0;

    const result = BMSSP(l, B, S, graph, dist);

    console.log('Boundary:', result.boundary);
    console.log('Vertices found:', result.vertices);
    console.log('Final distances:');
    for (let i = 0; i < graph.N; i++) {
        console.log(`  Vertex ${i}: ${dist[i]}`);
    }
    console.log();
}

function testCase4() {
    console.log('=== Test Case 4: Multiple Source Vertices ===');
    const graph = new Graph(6);

    graph.addUndirectedEdge(0, 1, 2.0);
    graph.addUndirectedEdge(1, 2, 1.0);
    graph.addUndirectedEdge(2, 3, 3.0);
    graph.addUndirectedEdge(3, 4, 1.0);
    graph.addUndirectedEdge(4, 5, 2.0);
    graph.addUndirectedEdge(0, 5, 8.0);

    const S = [0, 5];
    const B = 15;
    const l = 2;

    const dist = {};
    for (let i = 0; i < graph.N; i++) dist[i] = Infinity;
    for (const s of S) dist[s] = 0;

    const result = BMSSP(l, B, S, graph, dist);

    console.log('Boundary:', result.boundary);
    console.log('Vertices found:', result.vertices);
    console.log('Final distances:');
    for (let i = 0; i < graph.N; i++) {
        console.log(`  Vertex ${i}: ${dist[i]}`);
    }
    console.log();
}

function testCase5() {
    console.log('=== Test Case 5: Grid Graph (3x3) ===');
    const graph = new Graph(9);

    graph.addUndirectedEdge(0, 1, 1.0);
    graph.addUndirectedEdge(1, 2, 1.0);
    graph.addUndirectedEdge(0, 3, 1.0);
    graph.addUndirectedEdge(1, 4, 1.0);
    graph.addUndirectedEdge(2, 5, 1.0);
    graph.addUndirectedEdge(3, 4, 1.0);
    graph.addUndirectedEdge(4, 5, 1.0);
    graph.addUndirectedEdge(3, 6, 1.0);
    graph.addUndirectedEdge(4, 7, 1.0);
    graph.addUndirectedEdge(5, 8, 1.0);
    graph.addUndirectedEdge(6, 7, 1.0);
    graph.addUndirectedEdge(7, 8, 1.0);

    const S = [4];
    const B = 3;
    const l = 2;

    const dist = {};
    for (let i = 0; i < graph.N; i++) dist[i] = Infinity;
    for (const s of S) dist[s] = 0;

    const result = BMSSP(l, B, S, graph, dist);

    console.log('Boundary:', result.boundary);
    console.log('Vertices found:', result.vertices);
    console.log('Final distances:');
    for (let i = 0; i < graph.N; i++) {
        console.log(`  Vertex ${i}: ${dist[i]}`);
    }
    console.log();
}

function testCase6() {
    console.log('=== Test Case 6: Disconnected Graph ===');
    const graph = new Graph(6);

    graph.addUndirectedEdge(0, 1, 1.0);
    graph.addUndirectedEdge(1, 2, 2.0);
    graph.addUndirectedEdge(3, 4, 1.0);
    graph.addUndirectedEdge(4, 5, 1.5);

    const S = [0];
    const B = 10;
    const l = 1;

    const dist = {};
    for (let i = 0; i < graph.N; i++) dist[i] = Infinity;
    for (const s of S) dist[s] = 0;

    const result = BMSSP(l, B, S, graph, dist);

    console.log('Boundary:', result.boundary);
    console.log('Vertices found:', result.vertices);
    console.log('Final distances:');
    for (let i = 0; i < graph.N; i++) {
        console.log(`  Vertex ${i}: ${dist[i] === Infinity ? 'Infinity' : dist[i]}`);
    }
    console.log();
}

function testCase7() {
    console.log('=== Test Case 7: Weighted Cycle ===');
    const graph = new Graph(5);

    graph.addUndirectedEdge(0, 1, 2.0);
    graph.addUndirectedEdge(1, 2, 3.0);
    graph.addUndirectedEdge(2, 3, 1.0);
    graph.addUndirectedEdge(3, 4, 2.0);
    graph.addUndirectedEdge(4, 0, 4.0);
    graph.addUndirectedEdge(0, 2, 4.0);

    const S = [0];
    const B = 8;
    const l = 2;

    const dist = {};
    for (let i = 0; i < graph.N; i++) dist[i] = Infinity;
    for (const s of S) dist[s] = 0;

    const result = BMSSP(l, B, S, graph, dist);

    console.log('Boundary:', result.boundary);
    console.log('Vertices found:', result.vertices);
    console.log('Final distances:');
    for (let i = 0; i < graph.N; i++) {
        console.log(`  Vertex ${i}: ${dist[i]}`);
    }
    console.log();
}

function runAllTests() {
    testCase1();
    testCase2();
    testCase3();
    testCase4();
    testCase5();
    testCase6();
    testCase7();
}

runAllTests();