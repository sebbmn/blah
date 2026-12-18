<script>
import { WiredCard } from 'wired-elements';

/** @typedef {import('../data/local.js').Chat} Chat */
/** @typedef {import('../data/local.js').User} User */

/** @type {{ chat?: Partial<Chat>, currentUser?: Partial<User> }} */
let { chat = {}, currentUser = {} } = $props();

let chatDiv = $state(null);
let shouldAutoScroll = true;
let lastChatId = null;

const messages = $derived(chat?.messages ?? []);

$effect.pre(() => {
  const chatId = chat?.id ?? null;
  void messages.length;

  if (chatId !== lastChatId) {
    shouldAutoScroll = true;
    lastChatId = chatId;
    return;
  }

  if (chatDiv) {
    const threshold = 48;
    shouldAutoScroll =
      chatDiv.scrollHeight - chatDiv.scrollTop - chatDiv.clientHeight <= threshold;
  }
});

$effect(() => {
  void chat?.id;
  void messages.length;

  if (!shouldAutoScroll || !chatDiv) return;

  const frameId = requestAnimationFrame(() => {
    if (chatDiv) {
      chatDiv.scrollTop = chatDiv.scrollHeight;
    }
  });

  return () => cancelAnimationFrame(frameId);
});
</script>

<div class="blah-chat" bind:this={chatDiv} aria-live="polite">
  <p class="blah-chat__intro">Start of the conversation</p>
  {#each messages as msg, i (msg?.id || i)}
    {@const isSelf = Boolean(msg?.user?.id && currentUser?.id && msg.user.id === currentUser.id)}
    {@const senderName = isSelf ? 'Me' : (msg?.user?.name ?? 'Unknown')}
    <div class={isSelf ? 'blah-chat__message-self' : 'blah-chat__message-other'}>
      <p class="blah-chat__sender">
        <strong class="blah-chat__sender-name">{senderName}</strong>
      </p>
      <wired-card>
        {msg?.message ?? ''}
      </wired-card>
    </div>
  {/each}
</div>

<style>
.blah-chat {
  box-sizing: border-box;
  width: calc(100% - 16px);
  height: calc(100% - 16px);
  margin: 8px;
  padding: 7px;
  border-radius: 10px;
  background-image: radial-gradient(circle, #c9c7c7 1px, transparent 0%);
  background-size: 15px 15px;
  overflow-x: hidden;
  overflow-y: auto;
}

.blah-chat__intro {
  color: red;
  font-size: smaller;
}

.blah-chat__message-self {
  text-align: right;
  color: navy;
  margin-bottom: 25px;
}

.blah-chat__message-self .blah-chat__sender {
  width: 100%;
  color: navy;
}

.blah-chat__message-self .blah-chat__sender-name {
  padding-right: 15px;
  font-weight: bolder;
}

.blah-chat__message-other {
  text-align: left;
  color: teal;
  margin-bottom: 25px;
}

.blah-chat__message-other .blah-chat__sender {
  width: 100%;
  color: teal;
}

.blah-chat__message-other .blah-chat__sender-name {
  padding-left: 15px;
  font-weight: bolder;
}
</style>
