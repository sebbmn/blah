<script>
import ChatView from '../ChatView.svelte';

let { dataLoaded = false } = $props();
</script>

<ChatView {dataLoaded} isMobile={false} />
