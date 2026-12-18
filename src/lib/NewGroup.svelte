<script>
import { WiredInput, WiredButton } from 'wired-elements';
import ContactList from './ContactList.svelte';

/** @typedef {import('../data/local.js').User} User */
/** @typedef {import('../data/local.js').Group} Group */

/** @type {{ contacts?: User[], currentUser?: Partial<User>, onNewGroup?: (group: Partial<Group>) => void }} */
let { contacts = [], currentUser = {}, onNewGroup } = $props();

let name = $state('');
let description = $state('');
let avatar = $state('');
/** @type {User[]} */
let members = $state([]);
let error = $state('');

function addMember(member) {
  if (!member?.id) return;
  if (!members.some((mbr) => mbr.id === member.id)) {
    members = [...members, member];
  }
}

function removeMember(memberId) {
  members = members.filter((mbr) => mbr.id !== memberId);
}

function isValidAvatarUrl(value) {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function createGroup(e) {
  e?.preventDefault();

  const trimmedName = name.trim();
  const trimmedDescription = description.trim();
  const trimmedAvatar = avatar.trim();

  if (!trimmedName) {
    error = 'Please enter a group name.';
    return;
  }

  if (!isValidAvatarUrl(trimmedAvatar)) {
    error = 'Avatar URL must use https://.';
    return;
  }

  error = '';

  /** @type {Record<string, string>} */
  const membersMap = {};
  if (currentUser?.id) {
    membersMap[currentUser.id] = 'admin';
  }
  for (const member of members) {
    if (member?.id && member.id !== currentUser?.id) {
      membersMap[member.id] = 'member';
    }
  }

  onNewGroup?.({
    name: trimmedName,
    description: trimmedDescription,
    avatar: trimmedAvatar,
    groupType: 'group',
    lastMessage: '',
    members: membersMap
  });
}
</script>

<form class="blah-new-group" onsubmit={createGroup}>
  <div class="blah-new-group__field">
    <span class="blah-new-group__label">Group name</span>
    <wired-input
      class="blah-new-group__input"
      aria-label="Group name"
      placeholder="Enter name"
      value={name}
      oninput={(e) => (name = /** @type {any} */ (e.currentTarget).value ?? '')}
    ></wired-input>
  </div>

  <div class="blah-new-group__field">
    <span class="blah-new-group__label">Description</span>
    <wired-input
      class="blah-new-group__input"
      aria-label="Group description"
      placeholder="Enter description"
      value={description}
      oninput={(e) => (description = /** @type {any} */ (e.currentTarget).value ?? '')}
    ></wired-input>
  </div>

  <div class="blah-new-group__field">
    <span class="blah-new-group__label">Avatar URL (https)</span>
    <wired-input
      class="blah-new-group__input"
      aria-label="Group avatar URL"
      placeholder="https://..."
      value={avatar}
      oninput={(e) => (avatar = /** @type {any} */ (e.currentTarget).value ?? '')}
    ></wired-input>
  </div>

  {#if error}
    <p class="blah-new-group__error" role="alert">{error}</p>
  {/if}

  <div class="blah-new-group__members">
    {#each members as member (member.id)}
      <span class="blah-new-group__member-chip">
        <span>{member.name}</span>
        <button
          type="button"
          class="blah-new-group__remove-member"
          aria-label={`Remove ${member.name}`}
          onclick={() => removeMember(member.id)}
        >
          ×
        </button>
      </span>
    {:else}
      <p class="blah-new-group__members-empty">Add members to the list...</p>
    {/each}
  </div>

  <ContactList contactList={contacts} heading="Add members" onSelectContact={addMember} />

  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <wired-button class="blah-new-group__submit" onclick={createGroup}>Create</wired-button>
</form>

<style>
.blah-new-group {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.blah-new-group__field {
  width: calc(100% - 20px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.blah-new-group__label {
  font-size: 0.8rem;
}

.blah-new-group__input {
  width: 100%;
}

.blah-new-group__error {
  color: #b00020;
  font-size: 0.85rem;
  margin: 4px 0;
}

.blah-new-group__members {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  width: calc(100% - 20px);
  margin: 4px 0;
}

.blah-new-group__members-empty {
  margin: 0;
  font-size: 0.9rem;
}

.blah-new-group__member-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1px solid #666;
  border-radius: 12px;
  font-size: 0.85rem;
}

.blah-new-group__remove-member {
  background: none;
  border: none;
  padding: 0 2px;
  cursor: pointer;
  font: inherit;
  line-height: 1;
}

.blah-new-group__submit {
  margin-top: 8px;
}
</style>
