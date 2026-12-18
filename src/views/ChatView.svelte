<script>
import { groups, currentGroup, currentChat, currentUser } from '../store/stores.js';
import actions from '../store/actions.js';
import { router, navigate } from '../lib/router.svelte.js';
import GroupMenubar from '../lib/GroupMenubar.svelte';
import Chat from '../lib/Chat.svelte';
import MessageInput from '../lib/MessageInput.svelte';

/** @type {{ isMobile?: boolean, dataLoaded?: boolean }} */
let { isMobile = false, dataLoaded = false } = $props();

$effect(() => {
  if (router.name !== 'group') return;

  const groupId = router.params.id;
  if (!groupId) {
    navigate('/', { replace: true });
    return;
  }

  if (!dataLoaded) return;

  const match = $groups.find((group) => group.id === groupId);
  if (match) {
    if ($currentGroup?.id !== groupId) {
      actions.setCurrentGroup(groupId);
    }
  } else {
    navigate('/', { replace: true });
  }
});

function handleNewMessage(message) {
  if (!$currentGroup?.id) return;
  actions.newMessage($currentGroup.id, {
    message,
    user: $currentUser
  });
}
</script>

{#if router.name === 'group' && $currentGroup?.id}
  <div class="blah-chat-view">
    <div class="blah-chat-view__top">
      <GroupMenubar
        group={$currentGroup}
        {isMobile}
        onNavigateBack={() => navigate('/')}
      />
    </div>
    <div class="blah-chat-view__middle">
      <Chat chat={$currentChat} currentUser={$currentUser} />
    </div>
    <div class="blah-chat-view__bottom">
      <MessageInput onNewMessage={handleNewMessage} />
    </div>
  </div>
{/if}

<style>
.blah-chat-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
}

.blah-chat-view__top {
  border: 1px solid white;
  border-radius: 10px;
  height: 58px;
  padding: 5px;
  flex-shrink: 0;
}

.blah-chat-view__middle {
  border: 1px solid white;
  border-radius: 10px;
  flex: 1;
  min-height: 0;
  padding: 5px;
}

.blah-chat-view__bottom {
  border: 1px solid white;
  border-radius: 10px;
  height: 62px;
  padding: 5px;
  flex-shrink: 0;
}
</style>
