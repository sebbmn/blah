<script>
import { WiredCard, WiredButton, WiredIconButton } from 'wired-elements';
import { contacts, groups, currentUser } from '../store/stores.js';
import actions from '../store/actions.js';
import ContactList from '../lib/ContactList.svelte';
import NewGroup from '../lib/NewGroup.svelte';
import Icon from '../lib/Icon.svelte';

/** @type {{ onNavigateTo?: (groupId?: string) => void }} */
let { onNavigateTo } = $props();

let showNewGroup = $state(false);

function navigateBack() {
  if (showNewGroup) {
    showNewGroup = false;
  } else {
    onNavigateTo?.();
  }
}

function newConversation(user) {
  let existingGroup = $groups.find(
    (grp) => grp.groupType === 'dialog' && Boolean(grp.members?.[user.id])
  );

  if (!existingGroup) {
    const currentUserId = `${$currentUser.id}`;
    const targetUserId = `${user.id}`;
    const groupPayload = {
      avatar: user.avatar,
      description: 'private chat',
      groupType: 'dialog',
      lastMessage: '',
      members: { [currentUserId]: 'admin', [targetUserId]: 'admin' },
      name: user.name
    };
    existingGroup = actions.newGroup(groupPayload);
  }

  onNavigateTo?.(existingGroup.id);
}

function handleCreateGroup(groupData) {
  showNewGroup = false;
  const createdGroup = actions.newGroup(groupData);
  onNavigateTo?.(createdGroup.id);
}
</script>

<wired-card elevation="2" class="blah-new">
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <wired-icon-button
    class="blah-new__back-button"
    aria-label="Go back"
    onclick={navigateBack}
  >
    <Icon name="arrow_back" />
  </wired-icon-button>
  <h2 class="blah-new__heading">{showNewGroup ? 'New Group' : 'New Chat'}</h2>
  {#if !showNewGroup}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <wired-button
      elevation="2"
      class="blah-new__new-group-button"
      onclick={() => (showNewGroup = true)}
    >
      <span class="blah-new__card-content">
        <Icon name="group" />
        <span class="blah-new__card-label">New group</span>
      </span>
    </wired-button>
    <ContactList contactList={$contacts} onSelectContact={newConversation} />
  {:else}
    <NewGroup contacts={$contacts} currentUser={$currentUser} onNewGroup={handleCreateGroup} />
  {/if}
</wired-card>

<style>
.blah-new {
  width: calc(100% - 20px);
  height: calc(100% - 20px);
  position: relative;
  overflow-y: auto;
}

.blah-new__back-button {
  position: absolute;
  left: 0;
  top: 0;
}

.blah-new__heading {
  margin: 4px 0 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.blah-new__new-group-button {
  width: calc(100% - 20px);
  margin-top: 20px;
}

.blah-new__card-content {
  height: 36px;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.blah-new__card-label {
  text-align: center;
}
</style>
