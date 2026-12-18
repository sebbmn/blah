<script>
import { WiredCard, WiredListbox, WiredItem, WiredIconButton } from 'wired-elements';
import Avatar from './Avatar.svelte';
import Icon from './Icon.svelte';

/** @typedef {import('../data/local.js').Group} Group */

/** @type {{ groupList?: Group[], onNewGroup?: () => void, onSelectGroup?: (groupId: string) => void }} */
let { groupList = [], onNewGroup, onSelectGroup } = $props();

function handleKeydown(e, groupId) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onSelectGroup?.(groupId);
  }
}
</script>

<wired-card elevation="2" class="blah-group-list">
  <h2 class="blah-group-list__heading">Chats</h2>
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <wired-icon-button
    class="blah-group-list__add-group"
    aria-label="New chat or group"
    onclick={() => onNewGroup?.()}
  >
    <Icon name="add" />
  </wired-icon-button>
  <wired-listbox class="blah-group-list__listbox">
    {#each groupList as group (group.id)}
      <wired-item
        class="blah-group-list__item"
        value={group.id}
        role="option"
        aria-selected={false}
        tabindex="0"
        onclickcapture={() => onSelectGroup?.(group.id)}
        onkeydown={(e) => handleKeydown(e, group.id)}
      >
        <span class="blah-group-list__item-content">
          <Avatar image={{ src: group.avatar, alt: group.name }} />
          <span>{group.name}</span>
        </span>
      </wired-item>
    {/each}
  </wired-listbox>
</wired-card>

<style>
.blah-group-list {
  width: calc(100% - 20px);
  height: calc(100% - 20px);
  position: relative;
}

.blah-group-list__heading {
  margin: 4px 0 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.blah-group-list__listbox {
  --wired-item-selected-color: white;
  --wired-item-selected-bg: grey;
  max-height: calc(80dvh - 20px);
  overflow-y: auto;
  overflow-x: hidden;
  margin-top: 20px;
  width: calc(100% - 10px);
}

.blah-group-list__item {
  height: 40px;
  font-size: 1rem;
  padding: 5px 0;
  cursor: pointer;
}

.blah-group-list__item-content {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.blah-group-list__add-group {
  position: absolute;
  left: 0;
  top: 0;
}
</style>
