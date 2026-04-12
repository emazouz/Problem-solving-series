class DSU {
  #parent;

  constructor(size) {
    this.parent = Array.from({ length: size }, (_, i) => i);
  }

  find(i) {
    if (this.parent[i] === i) {
      return i;
    }
    return (this.parent[i] = this.find(this.parent[i]));
  }

  
 union(i, j) {
    const rootI = this.find(i);
    const rootJ = this.find(j);

    if (rootI === rootJ) {
    
      return true; 
    }
    
  
    this.parent[rootI] = rootJ;
    return false; 
  }
}


function orientation(p, q, r) {
  const val = (q[1] - p[1]) * (r[0] - q[0]) - (q[0] - p[0]) * (r[1] - q[1]);
  if (Math.abs(val) < 1e-9) return 0; 
  return val > 0 ? 1 : 2; 
}

function onSegment(p, q, r) {
  return (
    q[0] <= Math.max(p[0], r[0]) &&
    q[0] >= Math.min(p[0], r[0]) &&
    q[1] <= Math.max(p[1], r[1]) &&
    q[1] >= Math.min(p[1], r[1])
  );
}

function segmentsIntersect(seg1, seg2) {
  const [p1, q1] = seg1;
  const [p2, q2] = seg2;

  const o1 = orientation(p1, q1, p2);
  const o2 = orientation(p1, q1, q2);
  const o3 = orientation(p2, q2, p1);
  const o4 = orientation(p2, q2, q1);

  if (o1 !== o2 && o3 !== o4) {
    return true;
  }

  if (o1 === 0 && onSegment(p1, p2, q1)) return true;
  if (o2 === 0 && onSegment(p1, q2, q1)) return true;
  if (o3 === 0 && onSegment(p2, p1, q2)) return true;
  if (o4 === 0 && onSegment(p2, q1, q2)) return true;

  return false;
}

export function hasPartitions(
  width,
  height,
  walls
) {
  if (walls.length === 0) {
    return false;
  }

  const boundaries = [
    [ [0, 0], [0, height] ],
    [ [0, height], [width, height] ], 
    [ [width, 0], [width, height] ], 
    [ [0, 0], [width, 0] ],
  ];

  const wallSegments = walls.map((w) => [
    [w[0], w[1]],
    [w[2], w[3]],
  ]);

  const allSegments = [...boundaries, ...wallSegments];
  const n = allSegments.length;
  const dsu = new DSU(n);

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (segmentsIntersect(allSegments[i], allSegments[j])) {
     
        if (dsu.union(i, j)) {
          return true;
        }
      }
    }
  }

  if (dsu.find(0) === dsu.find(2)) {
    return true;
  }

  if (dsu.find(1) === dsu.find(3)) {
    return true;
  }

  return false;
}