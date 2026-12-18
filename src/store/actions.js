import { get } from 'svelte/store';
import data from '../data/index.js';
import { groups, chats, contacts, users, currentGroup, currentChat, currentUser } from './stores.js';

/** @typedef {import('../data/local.js').User} User */
/** @typedef {import('../data/local.js').Group} Group */
/** @typedef {import('../data/local.js').Chat} Chat */
/** @typedef {import('../data/local.js').Message} Message */
/** @typedef {{ id?: string, user?: Partial<User>, message: string, timestamp?: number }} MessageInput */
/** @typedef {Partial<Group>} GroupInput */

/** @param {string} userId */
function fetchData(userId) {
  groups.set(data.getGroups(userId));
  chats.set(data.getChats(userId));
  contacts.set(data.getContacts(userId));
  users.set(data.getUsers(userId));
}

/** @param {string} id */
function setCurrentUser(id) {
  currentUser.set(data.getUser(id));
}

function flushCurrentUser() {
  currentUser.set({});
  groups.set([]);
  chats.set([]);
  contacts.set([]);
  users.set([]);
  currentGroup.set({});
  currentChat.set({});
}

/** @param {string | undefined} groupId */
function setCurrentGroup(groupId) {
  if (!groupId) {
    currentGroup.set({});
    currentChat.set({});
    return;
  }

  const group = getGroup(groupId);
  currentGroup.set(group);
  currentChat.set(group.id ? getChat(groupId) : {});
}

/**
 * @param {string} id
 * @returns {Partial<Group>}
 */
function getGroup(id) {
  return get(groups).find((g) => g.id === id) || {};
}

/**
 * @param {string} id
 * @returns {Chat}
 */
function getChat(id) {
  return get(chats).find((c) => c.id === id) || { id, messages: [] };
}

/**
 * @param {string} id
 * @returns {Partial<User>}
 */
function getUser(id) {
  return data.getUser(id);
}

/**
 * @param {string} id
 * @returns {Partial<User>}
 */
function getContact(id) {
  return get(contacts).find((c) => c.id === id) || {};
}

/**
 * @param {string} groupId
 * @param {MessageInput} message
 */
function newMessage(groupId, message) {
  if (!groupId || !message) {
    return;
  }

  const chat = getChat(groupId);
  const text = message.message ?? '';

  /** @type {Message} */
  const createdMessage = {
    ...message,
    id: message.id || crypto.randomUUID(),
    user: message.user ?? {},
    message: text,
    timestamp: message.timestamp || Date.now(),
  };

  /** @type {Chat} */
  const updatedChat = {
    ...chat,
    id: groupId,
    messages: [...(chat?.messages ?? []), createdMessage],
  };

  chats.update((existingChats) => {
    const exists = existingChats.some((cht) => cht.id === groupId);
    if (!exists) {
      return [...existingChats, updatedChat];
    }
    return existingChats.map((cht) => (cht.id === groupId ? updatedChat : cht));
  });

  groups.update((existingGroups) =>
    existingGroups.map((grp) => (grp.id === groupId ? { ...grp, lastMessage: text } : grp))
  );

  const activeGroup = get(currentGroup);
  if (activeGroup?.id === groupId) {
    currentGroup.set({ ...activeGroup, lastMessage: text });
    currentChat.set(updatedChat);
  }
}

/**
 * @param {GroupInput} group
 * @returns {Group}
 */
function newGroup(group) {
  const id = crypto.randomUUID();

  /** @type {Group} */
  const createdGroup = {
    ...group,
    id,
    name: group.name ?? '',
    description: group.description ?? '',
    avatar: group.avatar ?? '',
    groupType: group.groupType ?? 'group',
    lastMessage: group.lastMessage ?? '',
    members: group.members ? { ...group.members } : {},
  };

  /** @type {Chat} */
  const emptyChat = {
    id,
    messages: [],
  };

  chats.update((existingChats) => [...existingChats, emptyChat]);
  groups.update((existingGroups) => [...existingGroups, createdGroup]);

  return createdGroup;
}

/** @param {string} contactId */
function newContact(contactId) {
  if (!contactId) {
    return;
  }

  const contact = getContact(contactId);
  if (contact.id) {
    // Contact already exists.
    return;
  }

  const user = getUser(contactId);
  if (user.id) {
    contacts.update((existingContacts) => [...existingContacts, /** @type {User} */ (user)]);
  }
}

export default {
  fetchData,
  setCurrentUser,
  flushCurrentUser,
  setCurrentGroup,
  newMessage,
  newGroup,
  newContact,
};
