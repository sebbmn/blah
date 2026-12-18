<script>
/** @type {{ image?: { src?: string, alt?: string } }} */
let { image = {} } = $props();

let hasError = $state(false);

const src = $derived(typeof image?.src === 'string' ? image.src.trim() : '');
const alt = $derived(image?.alt ?? '');
const initials = $derived.by(() => {
  const words = alt.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
});

$effect(() => {
  void src;
  hasError = false;
});
</script>

{#if src && !hasError}
  <img
    class="blah-avatar"
    {src}
    {alt}
    referrerpolicy="no-referrer"
    onerror={() => (hasError = true)}
  />
{:else}
  <span class="blah-avatar blah-avatar--fallback" role="img" aria-label={alt || 'Avatar'}>
    {initials}
  </span>
{/if}

<style>
.blah-avatar {
  height: 30px;
  width: 30px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  display: inline-block;
}

.blah-avatar--fallback {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #e6e6e6;
  color: #333;
  border: 1px solid #999;
  font-size: 0.7rem;
  font-weight: 700;
  box-sizing: border-box;
  user-select: none;
}
</style>
