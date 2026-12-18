<script>
import { WiredCard, WiredInput, WiredIconButton } from 'wired-elements';
import Icon from './Icon.svelte';

/** @type {{ onNewMessage?: (message: string) => void }} */
let { onNewMessage } = $props();

let input = $state('');

function submit() {
  const trimmed = input.trim();
  if (!trimmed) return;
  onNewMessage?.(trimmed);
  input = '';
}

function handleSubmit(e) {
  e.preventDefault();
  submit();
}

function handleKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    submit();
  }
}
</script>

<wired-card elevation="2" class="blah-message-input">
  <form class="blah-message-input__form" onsubmit={handleSubmit}>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <wired-input
      class="blah-message-input__input"
      aria-label="Message"
      placeholder="Enter message..."
      value={input}
      oninput={(e) => (input = /** @type {any} */ (e.currentTarget).value ?? '')}
      onkeydown={handleKeydown}
    ></wired-input>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <wired-icon-button
      class="blah-message-input__send"
      aria-label="Send message"
      onclick={submit}
    >
      <Icon name="send" />
    </wired-icon-button>
  </form>
</wired-card>

<style>
.blah-message-input {
  width: calc(100% - 20px);
  height: 45px;
}

.blah-message-input__form {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 100%;
}

.blah-message-input__input {
  flex: 1;
  min-width: 0;
}

.blah-message-input__send {
  flex-shrink: 0;
}
</style>
