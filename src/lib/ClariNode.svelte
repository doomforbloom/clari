<script lang="ts">
    import { useSvelteFlow, type NodeProps } from "@xyflow/svelte";
    import { global } from "./Global.svelte";

    let { id, data }: NodeProps = $props();
    let { updateNodeData } = useSvelteFlow();
</script>

<div class="flex flex-col w-80 gap-2 p-5 bg-white border rounded">
    <div class="flex flex-row justify-between items-center">
        <h1>Normal Node</h1>
        <button
            class="text-xs py-3 px-5 rounded bg-gray-100 hover:bg-gray-200 hover:cursor-pointer"
            onclick={() => {
                global.currLayerID = data.title as string;
            }}>New Lyr</button
        >
    </div>
    <div class="flex flex-col">
        <small class="mb-1">Title</small>
        <input
            id="title"
            name="title"
            value={data.title as string}
            oninput={(e: Event) => {
                const target = e.currentTarget as HTMLInputElement;
                updateNodeData(id, { title: target.value });
            }}
            class="nodrag nopan p-2 rounded bg-gray-100"
        />
    </div>
    <div class="flex flex-col">
        <small class="mb-1">Content</small>
        <textarea
            id="content"
            name="content"
            value={data.content as string}
            oninput={(e: Event) => {
                const target = e.currentTarget as HTMLInputElement;
                updateNodeData(id, { content: target.value });
            }}
            class="nodrag nopan p-2 rounded bg-gray-100"
            rows={6}
        ></textarea>
    </div>
</div>
