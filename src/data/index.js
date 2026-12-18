import data from './local.js';

// Read-only data facade backed by local mock data.
// Mutations (sending messages, creating groups, adding contacts) live in-memory in src/store/actions.js.

export default {
  getUser: data.getUser,
  getUsers: data.getUsers,
  getContacts: data.getContacts,
  getGroup: data.getGroup,
  getGroups: data.getGroups,
  getChats: data.getChats,
  getChat: data.getChat,
};
