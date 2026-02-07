// import { storage, type clariNode, type clariEdge } from "./Global.svelte";

// export function getActiveEdges(currentActiveNodes: clariNode[]): clariEdge[] {
//     let activeEdges: clariEdge[] = [];

//     // gets first edge and compares it to all active nodes. if the edge belongs to one of the nodes' source, it is added to activeEdges array
//     for (
//         let edgeIndex = 0;
//         edgeIndex < storage.allEdges.length;
//         edgeIndex++
//     ) {
//         for (let nodeIndex = 0; nodeIndex < currentActiveNodes.length; nodeIndex++) {
//             if (storage.allEdges[edgeIndex].source == currentActiveNodes[nodeIndex].id) {
//                 activeEdges.push(storage.allEdges[edgeIndex]);
//             }
//         }
//     }

//     return activeEdges;
// }