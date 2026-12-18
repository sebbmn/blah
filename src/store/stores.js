import { writable } from 'svelte/store';

/** @typedef {import('../data/local.js').User} User */
/** @typedef {import('../data/local.js').Group} Group */
/** @typedef {import('../data/local.js').Chat} Chat */
/** @typedef {import('../data/local.js').Message} Message */

/** @type {import('svelte/store').Writable<User[]>} */
export const users = writable([]);
/** @type {import('svelte/store').Writable<Group[]>} */
export const groups = writable([]);
/** @type {import('svelte/store').Writable<Chat[]>} */
export const chats = writable([]);
/** @type {import('svelte/store').Writable<User[]>} */
export const contacts = writable([]);
/** @type {import('svelte/store').Writable<Partial<User>>} */
export const currentUser = writable({});
/** @type {import('svelte/store').Writable<Partial<Group>>} */
export const currentGroup = writable({});
/** @type {import('svelte/store').Writable<Partial<Chat>>} */
export const currentChat = writable({});
