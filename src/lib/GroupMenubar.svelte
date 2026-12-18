<script>
import { WiredCard, WiredButton, WiredIconButton, WiredDialog } from 'wired-elements';
import Avatar from './Avatar.svelte';
import Icon from './Icon.svelte';

/** @typedef {import('../data/local.js').Group} Group */

/** @type {{ group?: Partial<Group>, isMobile?: boolean, onNavigateBack?: () => void }} */
let { group = {}, isMobile = false, onNavigateBack } = $props();

let showGroupInfo = $state(false);
let dialogContentEl = $state(null);

const avatarSrc = $derived(typeof group?.avatar === 'string' ? group.avatar.trim() : '');

function toggleGroupInfo() {
  showGroupInfo = !showGroupInfo;
}

function handleDialogClick(e) {
  if (showGroupInfo && dialogContentEl && !e.composedPath().includes(dialogContentEl)) {
    showGroupInfo = false;
  }
}

$effect(() => {
  if (!showGroupInfo) return;

  function handleKeydown(e) {
    if (e.key === 'Escape') {
      showGroupInfo = false;
    }
  }

  window.addEventListener('keydown', handleKeydown);
  return () => window.removeEventListener('keydown', handleKeydown);
});
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<wired-dialog open={showGroupInfo} onclick={handleDialogClick}>
  <div class="blah-group-menubar__group-info" bind:this={dialogContentEl}>
    <h3 class="blah-group-menubar__dialog-title">{group?.name ?? ''}</h3>
    {#if avatarSrc}
      <div class="blah-group-menubar__dialog-media">
        <img
          class="blah-group-menubar__dialog-image"
          src={avatarSrc}
          alt={group?.name ?? 'Group'}
          referrerpolicy="no-referrer"
        />
      </div>
    {/if}
    <div class="blah-group-menubar__dialog-actions">
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <wired-button onclick={toggleGroupInfo}>Close</wired-button>
    </div>
  </div>
</wired-dialog>

<wired-card elevation="2" class="blah-group-menubar">
  <div class="blah-group-menubar__container">
    {#if isMobile}
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <wired-icon-button
        class="blah-group-menubar__back"
        aria-label="Back to chats"
        onclick={() => onNavigateBack?.()}
      >
        <Icon name="arrow_back" />
      </wired-icon-button>
    {/if}
    <button
      type="button"
      class="blah-group-menubar__info"
      onclick={toggleGroupInfo}
      title="Group info"
      aria-label="Group info"
    >
      <span class="blah-group-menubar__avatar">
        <Avatar image={{ src: group?.avatar, alt: group?.name }} />
      </span>
      <span class="blah-group-menubar__name">{group?.name ?? ''}</span>
    </button>
  </div>
</wired-card>

<style>
.blah-group-menubar {
  width: 100%;
  height: 100%;
  padding: 0;
}

.blah-group-menubar__group-info {
  width: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.blah-group-menubar__dialog-title {
  margin: 0;
}

.blah-group-menubar__dialog-media {
  width: 100%;
}

.blah-group-menubar__dialog-image {
  max-height: 35dvh;
  width: 100%;
  object-fit: cover;
  display: block;
}

.blah-group-menubar__dialog-actions {
  width: 100%;
  text-align: center;
}

.blah-group-menubar__container {
  box-sizing: border-box;
  width: 100%;
  height: 58px;
  padding: 0 10px 0 15px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
}

.blah-group-menubar__back {
  flex-shrink: 0;
}

.blah-group-menubar__info {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
  text-align: left;
}

.blah-group-menubar__name {
  margin-left: 5px;
}

.blah-group-menubar__avatar {
  display: inline-flex;
  align-items: center;
  margin: 3px;
  padding-right: 6px;
}
</style>
