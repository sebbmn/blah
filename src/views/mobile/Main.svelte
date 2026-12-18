<script>
import { router } from '../../lib/router.svelte.js';
import SidebarView from '../SidebarView.svelte';
import ChatView from '../ChatView.svelte';

let { dataLoaded = false } = $props();
</script>

{#if router.name === 'group'}
  <ChatView {dataLoaded} isMobile={true} />
{:else}
  <SidebarView />
{/if}
