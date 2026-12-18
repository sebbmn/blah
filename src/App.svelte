<script>
import { untrack } from 'svelte';
import { currentUser } from './store/stores.js';
import actions from './store/actions.js';
import { router, navigate } from './lib/router.svelte.js';
import Left from './views/desktop/Left.svelte';
import Center from './views/desktop/Center.svelte';
import Mobile from './views/mobile/Main.svelte';
import Login from './views/Login.svelte';

let isMobile = $state(
  typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches
);
let loadedUserId = $state(null);

$effect(() => {
  const mediaQuery = window.matchMedia('(max-width: 700px)');
  const handleChange = (e) => {
    isMobile = e.matches;
  };
  isMobile = mediaQuery.matches;
  mediaQuery.addEventListener('change', handleChange);
  return () => mediaQuery.removeEventListener('change', handleChange);
});

$effect(() => {
  const userId = $currentUser?.id;
  if (userId) {
    if (untrack(() => loadedUserId) !== userId) {
      actions.fetchData(userId);
      loadedUserId = userId;
    }
  } else {
    loadedUserId = null;
    if (router.name !== 'login') {
      navigate('/login', { replace: true });
    }
  }
});

$effect(() => {
  if ($currentUser?.id && router.name === 'login') {
    navigate('/', { replace: true });
  }
});

const dataLoaded = $derived(Boolean($currentUser?.id) && loadedUserId === $currentUser.id);
</script>

<main>
  {#if !$currentUser?.id}
    <div id="blah-layout">
      <Login />
    </div>
  {:else if isMobile}
    <div id="blah-layout">
      <div class="blah-layout-mobile">
        <Mobile {dataLoaded} />
      </div>
    </div>
  {:else}
    <div id="blah-layout">
      <div class="blah-layout-left">
        <Left />
      </div>
      <div class="blah-layout-center-extended">
        <Center {dataLoaded} />
      </div>
    </div>
  {/if}
</main>

<style>
main {
  text-align: center;
  font-family: "Gloria Hallelujah", cursive;
  font-size: 1rem;
}

#blah-layout {
  max-width: 1440px;
  height: calc(100dvh - 60px);
  margin: 0 auto;
  display: flex;
}

.blah-layout-left {
  border-radius: 10px;
  width: 350px;
  flex-shrink: 0;
}

.blah-layout-center-extended {
  border-radius: 10px;
  flex: 1;
  min-width: 0;
}

.blah-layout-mobile {
  border-radius: 10px;
  width: 100%;
}
</style>
