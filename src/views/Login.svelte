<script>
import { WiredCard, WiredListbox, WiredItem } from 'wired-elements';
import { navigate } from '../lib/router.svelte.js';
import { currentUser } from '../store/stores.js';
import actions from '../store/actions.js';

const users = ['usr1', 'usr2', 'usr3', 'usr4'];

function login(userId) {
  actions.setCurrentUser(userId);
  navigate('/');
}

function handleKeydown(e, userId) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    login(userId);
  }
}

$effect(() => {
  if ($currentUser?.id) {
    navigate('/', { replace: true });
  }
});
</script>

<wired-card elevation="2" class="blah-login">
  <h1 class="blah-login__heading">LOGIN</h1>
  <wired-listbox class="blah-login__listbox">
    {#each users as user (user)}
      <wired-item
        class="blah-login__item"
        value={user}
        role="option"
        aria-selected={false}
        tabindex="0"
        onclickcapture={() => login(user)}
        onkeydown={(e) => handleKeydown(e, user)}
      >
        {user}
      </wired-item>
    {/each}
  </wired-listbox>
</wired-card>

<style>
.blah-login {
  width: 300px;
  margin: auto;
}

.blah-login__heading {
  margin: 8px 0 0;
  font-size: 1.25rem;
}

.blah-login__listbox {
  --wired-item-selected-color: white;
  --wired-item-selected-bg: lightgrey;
  max-height: calc(80dvh - 20px);
  overflow-y: auto;
  overflow-x: hidden;
  margin-top: 20px;
  width: calc(100% - 10px);
}

.blah-login__item {
  height: 40px;
  font-size: 1rem;
  padding: 5px 0;
  cursor: pointer;
}
</style>
