<script lang="ts">
    import {
        SvelteFlow,
        Background,
        BackgroundVariant,
        Panel,
        useSvelteFlow,
        MiniMap,
        Controls,
    } from "@xyflow/svelte";
    import {
        global,
        storage,
        type clariEdge,
        type clariNode,
        type layer,
    } from "./Global.svelte";
    import "@xyflow/svelte/dist/style.css";
    import ClariNode from "./ClariNode.svelte";

    type toolType = "Add Node" | "No Tool";

    const nodeTypes = { clariNode: ClariNode };
    let currentLayer: layer = getCurrentLayer();

    function getCurrentLayer(): layer {
        storage.allLayers.forEach((layer) => {     
            if (layer.layerID == global.currLayerID) {
                return layer;
            }
        });

        return {
            layerID: "Root",
            layerData: {
                nodes: [
                    {
                        id: "node1",
                        position: { x: 0, y: 0 },
                        type: "clariNode",
                        data: {
                            title: "This is your 1st Node",
                            content: "Mhm",
                            parentID: global.currLayerID,
                        },
                    },
                ],
                edges: [],
            },
        };
    }

    let nodes: clariNode[] = $derived(currentLayer.layerData.nodes);
    let edges: clariEdge[] = $derived(currentLayer.layerData.edges);

    let currentTool: toolType = $state("No Tool");

    // timer to save nodes if no input is taken and delay has been exceeded
    // called by handlers
    let timeoutID: ReturnType<typeof setTimeout> | null = null;
    const saveDelay = 200;
    function startSaveProcess() {
        if (timeoutID != null) {
            clearTimeout(timeoutID);
        }

        timeoutID = setTimeout(saveData, saveDelay);
    }

    // called by startSaveProcess()
    function saveData() {
        storage.allLayers.forEach(layer => {
            if (layer.layerID == global.currLayerID) {
                layer = currentLayer;
            }
        });
        
        localStorage.setItem("allLayers", JSON.stringify(storage.allLayers));
    }

    // change tools
    function handleKeyUp(e: KeyboardEvent) {
        if (e.key == "a") {
            if (currentTool == "Add Node") {
                currentTool = "No Tool";
            } else {
                currentTool = "Add Node";
            }
        }
        startSaveProcess();
    }

    // handle clicks for adding nodes and saving nodes
    function handleClick(e: MouseEvent, paneClick: boolean) {
        if (currentTool == "Add Node" && paneClick) {
            addNode(e);
        }
        startSaveProcess();
    }

    // called by clickHandler()
    let { screenToFlowPosition } = useSvelteFlow();
    function addNode(e: MouseEvent) {
        let newNode: clariNode = {
            id: crypto.randomUUID().toString(),
            position: screenToFlowPosition({ x: e.x, y: e.y }),
            type: "clariNode",
            data: {
                title: "Hello",
                content: "huh?",
                parentID: global.currLayerID,
            },
        };  
        nodes = [...nodes, newNode];
    }
</script>

<svelte:window
    onkeyup={(e: KeyboardEvent) => {
        handleKeyUp(e);
    }}
    onclick={(e: MouseEvent) => {
        handleClick(e, false); // used for creating new nodes
    }}
    onpointerdown={(e: MouseEvent) => {
        handleClick(e, false); // may need own handler mainly used for saving
    }}
/>
<div style:width="100vw" style:height="100vh">
    <SvelteFlow
        bind:nodes
        bind:edges
        snapGrid={[40, 40]}
        onpaneclick={(e) => {
            handleClick(e.event, true);
        }}
        {nodeTypes}
        fitView
    >
        <Panel position="bottom-center">
            <h2>Current Tool: {currentTool}</h2>
        </Panel>
        <Panel position="top-center">
            <h2>Current Layer: {global.currLayerID}</h2>
        </Panel>
        <MiniMap />
        <Controls />
        <Background variant={BackgroundVariant.Lines} />
    </SvelteFlow>
</div>
