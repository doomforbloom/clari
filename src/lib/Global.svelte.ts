export type clariNode = {
    id: string,
    position: { x: number } & { y: number },
    type: "clariNode",
    data: data
}

export type clariEdge = {
    id: string,
    source: string,
    target: string
}

export type data = { title: string } & { content: string } & { parentID: string };
export type layer = { nodes: clariNode[] } & { edges: clariEdge[] };

export let storage = $state.raw<{ layerID: layer, layerData: {nodes: clariNode[]} & {edges: clariEdge[]} }>();
export let global = $state<{ currLayerID: string }>({ currLayerID: "Root" });

// get nodes from local storage
function getAllData(): layer[] {
    let layersRawData: string | null = localStorage.getItem("allLayers");

    if (layersRawData == null) {
        let defaultLayersData: layer = 
            {
                layerID: "Root", layerData: {
                    nodes: [{
                        id: "1",
                        position: { x: 0, y: 0 },
                        type: "clariNode",
                        data: { title: "1st Node", content: "This is your first node", parentID: "Root" }
                    }], edges: []
                }
            }

        localStorage.setItem("allLayers", JSON.stringify(defaultLayersData));
        return defaultLayersData;
    }
    return JSON.parse(layersRawData);
}

storage.allLayers = getAllData();