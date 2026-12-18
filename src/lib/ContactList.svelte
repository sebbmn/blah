<script>
import { WiredListbox, WiredItem } from 'wired-elements';
import Avatar from './Avatar.svelte';

/** @typedef {import('../data/local.js').User} User */

/** @type {{ contactList?: User[], onSelectContact?: (contact: User) => void, heading?: string }} */
let { contactList = [], onSelectContact, heading = 'Contacts' } = $props();

function handleKeydown(e, contact) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onSelectContact?.(contact);
  }
}
</script>

<div class="blah-contact-list">
  {#if heading}
    <h3 class="blah-contact-list__heading">{heading}</h3>
  {/if}
  <wired-listbox class="blah-contact-list__listbox">
    {#each contactList as contact (contact.id)}
      <wired-item
        class="blah-contact-list__item"
        value={contact.id}
        role="option"
        aria-selected={false}
        tabindex="0"
        onclickcapture={() => onSelectContact?.(contact)}
        onkeydown={(e) => handleKeydown(e, contact)}
      >
        <span class="blah-contact-list__item-content">
          <Avatar image={{ src: contact.avatar, alt: contact.name }} />
          <span>{contact.name}</span>
        </span>
      </wired-item>
    {/each}
  </wired-listbox>
</div>

<style>
.blah-contact-list {
  width: 100%;
}

.blah-contact-list__heading {
  margin: 16px 0 4px;
  font-size: 1rem;
  font-weight: 700;
}

.blah-contact-list__listbox {
  --wired-item-selected-color: white;
  --wired-item-selected-bg: grey;
  max-height: calc(80dvh - 20px);
  overflow-y: auto;
  overflow-x: hidden;
  margin-top: 8px;
  width: calc(100% - 10px);
}

.blah-contact-list__item {
  height: 40px;
  font-size: 1rem;
  padding: 5px 0;
  cursor: pointer;
}

.blah-contact-list__item-content {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
</style>
