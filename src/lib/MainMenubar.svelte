<script>
import { WiredCard, WiredListbox, WiredItem } from 'wired-elements';
import Avatar from './Avatar.svelte';

/** @typedef {import('../data/local.js').User} User */

/** @type {{ user?: Partial<User>, onLogout?: () => void }} */
let { user = {}, onLogout } = $props();

let showUserMenu = $state(false);
let menuContainerEl = $state(null);

function toggleUserMenu() {
  showUserMenu = !showUserMenu;
}

function handleLogout() {
  showUserMenu = false;
  onLogout?.();
}

function handleLogoutKeydown(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    handleLogout();
  }
}

$effect(() => {
  if (!showUserMenu) return;

  function handleKeydown(e) {
    if (e.key === 'Escape') {
      showUserMenu = false;
    }
  }

  function handlePointerDown(e) {
    if (menuContainerEl && !e.composedPath().includes(menuContainerEl)) {
      showUserMenu = false;
    }
  }

  window.addEventListener('keydown', handleKeydown);
  window.addEventListener('pointerdown', handlePointerDown);
  return () => {
    window.removeEventListener('keydown', handleKeydown);
    window.removeEventListener('pointerdown', handlePointerDown);
  };
});
</script>

<wired-card elevation="2" class="blah-main-menubar">
  <div class="blah-main-menubar__container" bind:this={menuContainerEl}>
    <button
      type="button"
      class="blah-main-menubar__avatar"
      onclick={toggleUserMenu}
      aria-haspopup="menu"
      aria-expanded={showUserMenu}
      aria-label="User menu"
    >
      <Avatar image={{ src: user?.avatar, alt: user?.name }} />
    </button>
    <p class="blah-main-menubar__name">{user?.name ?? ''}</p>
    {#if showUserMenu}
      <wired-listbox class="blah-main-menubar__user-menu" role="menu">
        <wired-item
          class="blah-main-menubar__user-menu-item"
          value="log out"
          role="menuitem"
          tabindex="0"
          onclickcapture={handleLogout}
          onkeydown={handleLogoutKeydown}
        >
          Log out
        </wired-item>
      </wired-listbox>
    {/if}
  </div>
</wired-card>

<style>
.blah-main-menubar {
  width: 100%;
  height: 100%;
  padding: 0;
}

.blah-main-menubar__container {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 0 10px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
}

.blah-main-menubar__avatar {
  display: inline-flex;
  align-items: center;
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
}

.blah-main-menubar__name {
  margin: 0;
}

.blah-main-menubar__user-menu {
  --wired-item-selected-color: white;
  --wired-item-selected-bg: grey;
  position: absolute;
  background-color: white;
  top: 50px;
  left: 10px;
  z-index: 10;
}

.blah-main-menubar__user-menu-item {
  cursor: pointer;
}
</style>
