<script>
import { groups, currentUser } from '../store/stores.js';
import actions from '../store/actions.js';
import { navigate } from '../lib/router.svelte.js';
import GroupList from '../lib/GroupList.svelte';
import MainMenubar from '../lib/MainMenubar.svelte';
import New from './New.svelte';

let showNewChat = $state(false);

function openGroup(id) {
  actions.setCurrentGroup(id);
  navigate(`/group/${id}`);
}

function handleNavigateTo(id) {
  showNewChat = false;
  if (id) {
    openGroup(id);
  }
}

function handleLogout() {
  actions.flushCurrentUser();
  navigate('/login', { replace: true });
}
</script>

<div class="blah-sidebar">
  <div class="blah-sidebar__top">
    <MainMenubar user={$currentUser} onLogout={handleLogout} />
  </div>
  <div class="blah-sidebar__middle">
    {#if showNewChat}
      <New onNavigateTo={handleNavigateTo} />
    {:else}
      <GroupList
        groupList={$groups}
        onNewGroup={() => (showNewChat = true)}
        onSelectGroup={openGroup}
      />
    {/if}
  </div>
</div>

<style>
.blah-sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
}

.blah-sidebar__top {
  border: 1px solid white;
  border-radius: 10px;
  height: 58px;
  padding: 5px;
  flex-shrink: 0;
}

.blah-sidebar__middle {
  border: 1px solid white;
  border-radius: 10px;
  flex: 1;
  min-height: 0;
  padding: 5px;
}
</style>
