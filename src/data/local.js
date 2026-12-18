import mockData from './mockData.json';

/**
 * @typedef {{
 *   name: string,
 *   avatar: string,
 *   groups: string[],
 *   contacts: string[],
 * }} RawUser
 *
 * @typedef {RawUser & { id: string }} User
 *
 * @typedef {{
 *   name: string,
 *   description: string,
 *   avatar: string,
 *   groupType: string,
 *   lastMessage: string,
 *   members: Record<string, string>,
 * }} RawGroup
 *
 * @typedef {RawGroup & { id: string }} Group
 *
 * @typedef {{
 *   user: string,
 *   message: string,
 *   timestamp: number,
 * }} RawMessage
 *
 * @typedef {{
 *   id: string,
 *   user: Partial<User>,
 *   message: string,
 *   timestamp: number,
 * }} Message
 *
 * @typedef {{
 *   id: string,
 *   messages: Message[],
 * }} Chat
 */

/** @type {Record<string, RawUser>} */
const rawUsers = mockData.users;
/** @type {Record<string, RawGroup>} */
const rawGroups = mockData.groups;
/** @type {Record<string, Record<string, RawMessage>>} */
const rawChats = mockData.chats;

/**
 * @param {string} id
 * @returns {RawUser | undefined}
 */
function getRawUser(id) {
  return id && Object.prototype.hasOwnProperty.call(rawUsers, id) ? rawUsers[id] : undefined;
}

/**
 * @param {string} groupId
 * @returns {RawGroup | undefined}
 */
function getRawGroup(groupId) {
  return groupId && Object.prototype.hasOwnProperty.call(rawGroups, groupId) ? rawGroups[groupId] : undefined;
}

/**
 * @param {string} groupId
 * @returns {Record<string, RawMessage> | undefined}
 */
function getRawChat(groupId) {
  return groupId && Object.prototype.hasOwnProperty.call(rawChats, groupId) ? rawChats[groupId] : undefined;
}

/**
 * @param {string} userId
 * @returns {User[]}
 */
function getUsers(userId) {
  const user = getRawUser(userId);
  const userGroups = Array.isArray(user?.groups) ? user.groups : [];
  /** @type {Set<string>} */
  const memberIds = new Set();

  for (const groupId of userGroups) {
    const group = getRawGroup(groupId);
    if (!group || !group.members) {
      continue;
    }
    for (const memberId of Object.keys(group.members)) {
      if (memberId !== userId) {
        memberIds.add(memberId);
      }
    }
  }

  /** @type {User[]} */
  const users = [];
  for (const memberId of memberIds) {
    const rawMember = getRawUser(memberId);
    if (rawMember) {
      users.push({ ...rawMember, id: memberId });
    }
  }

  return users;
}

/**
 * @param {string} id
 * @returns {Partial<User>}
 */
function getUser(id) {
  const user = getRawUser(id);
  return user ? { ...user, id } : {};
}

/**
 * @param {string} userId
 * @returns {User[]}
 */
function getContacts(userId) {
  const user = getRawUser(userId);
  const contactIds = Array.isArray(user?.contacts) ? user.contacts : [];
  /** @type {User[]} */
  const contacts = [];

  for (const contactId of contactIds) {
    const rawContact = getRawUser(contactId);
    if (rawContact) {
      contacts.push({ ...rawContact, id: contactId });
    }
  }

  return contacts;
}

/**
 * @param {string} userId
 * @returns {Group[]}
 */
function getGroups(userId) {
  const user = getRawUser(userId);
  const groupIds = Array.isArray(user?.groups) ? user.groups : [];
  /** @type {Group[]} */
  const groups = [];

  for (const groupId of groupIds) {
    const rawGroup = getRawGroup(groupId);
    if (rawGroup) {
      groups.push(_formatGroup(userId, groupId, rawGroup));
    }
  }

  return groups;
}

/**
 * @param {string} userId
 * @param {string} groupId
 * @returns {Partial<Group>}
 */
function getGroup(userId, groupId) {
  const user = getRawUser(userId);
  const isInGroup = Array.isArray(user?.groups) && user.groups.includes(groupId);
  const rawGroup = getRawGroup(groupId);

  if (!isInGroup || !rawGroup) {
    return {};
  }

  return _formatGroup(userId, groupId, rawGroup);
}

/**
 * @param {string} userId
 * @returns {Chat[]}
 */
function getChats(userId) {
  const user = getRawUser(userId);
  const groupIds = Array.isArray(user?.groups) ? user.groups : [];
  /** @type {Chat[]} */
  const chats = [];

  for (const groupId of groupIds) {
    chats.push(getChat(userId, groupId));
  }

  return chats;
}

/**
 * @param {string} userId
 * @param {string} groupId
 * @returns {Chat}
 */
function getChat(userId, groupId) {
  const user = getRawUser(userId);
  const isInGroup = Array.isArray(user?.groups) && user.groups.includes(groupId);
  const chat = getRawChat(groupId);

  /** @type {Chat} */
  const formattedChat = {
    id: groupId ?? '',
    messages: [],
  };

  if (!isInGroup || !chat) {
    return formattedChat;
  }

  for (const [id, value] of Object.entries(chat)) {
    if (!value) {
      continue;
    }
    formattedChat.messages.push({
      id,
      ...value,
      user: getUser(value.user),
    });
  }

  return formattedChat;
}

/**
 * @param {string} userId
 * @param {string} groupId
 * @param {RawGroup} rawGroup
 * @returns {Group}
 */
function _formatGroup(userId, groupId, rawGroup) {
  const members = rawGroup.members ? { ...rawGroup.members } : {};

  if (rawGroup.groupType !== 'dialog') {
    return {
      id: groupId,
      ...rawGroup,
      members,
    };
  }

  /** @type {RawUser | undefined} */
  let interlocutor;
  for (const memberId of Object.keys(members)) {
    if (memberId !== userId) {
      interlocutor = getRawUser(memberId);
    }
  }

  return {
    id: groupId,
    ...rawGroup,
    members,
    name: interlocutor?.name || '',
    avatar: interlocutor?.avatar || '',
  };
}

export default { getUser, getUsers, getContacts, getGroups, getGroup, getChats, getChat };
