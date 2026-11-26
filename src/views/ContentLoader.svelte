<script>
  import { getPosts } from '../functions/api';
  import Loader from "../components/Loader.svelte";
  import ErrorMessage from "../components/ErrorMessage.svelte";
  import Page from "../components/Page.svelte";
  import { page_scroll } from '../store';
  import { scrollWindowTo } from '../actions/scrollWindowTo';

  export let params;
  export let prepopulate_content;
  export let component;

  // Resolve component and params together with their content. Svelte 5 waits a
  // microtask before showing {#await}'s pending state, so the previous {:then}
  // branch briefly sees the *new* component with the *old* content
  // (eg. PostSingle with the PostList array -> content.title is undefined).
  $: request = prepopulate_content
    ? null
    : getPosts(params).then((content) => ({ content, component, params }));
</script>

{#if prepopulate_content}
  <svelte:component this={component} content={prepopulate_content} {params} />
{:else}
  {#await request}
    <div style="margin-top: 6rem">
      <Loader />
    </div>
  {:then loaded}
    <svelte:component this={loaded.component} content={loaded.content} params={loaded.params} />
    <div style="display:none" use:scrollWindowTo={$page_scroll}></div>
  {:catch error}
    <Page center=true>
      <ErrorMessage {error} />
    </Page>
  {/await}
{/if}