<template>
    <client-only>
        <bubble-menu v-if="editor" :editor="editor" :options="{ placement: 'bottom', offset: 8 }">
            <div class="bubble-menu">
                <button @click="editor.chain().focus().toggleBold().run()" :class="{ 'is-active': editor.isActive('bold') }">
                Bold
                </button>
                <button
                @click="editor.chain().focus().toggleItalic().run()"
                :class="{ 'is-active': editor.isActive('italic') }"
                >
                Italic
                </button>
                <button
                @click="editor.chain().focus().toggleStrike().run()"
                :class="{ 'is-active': editor.isActive('strike') }"
                >
                Strike
                </button>
            </div>
        </bubble-menu>

        <bubble-menu
        v-if="editor"
        :editor="editor"
        :should-show="() => editor.isActive('bulletList') || editor.isActive('orderedList')"
        :get-referenced-virtual-element="getListVirtualElement"
        :options="{ placement: 'top-start', offset: 8 }"
        >
            <div class="bubble-menu">
                <button type="button" @click="toggleListType">Toggle list type</button>
            </div>
        </bubble-menu>

        <floating-menu :editor="editor" v-if="editor">
            <div class="floating-menu">
                <button
                @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
                :class="{ 'is-active': editor.isActive('heading', { level: 2 }) }"
                >
                H2
                </button>
                <button
                @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
                :class="{ 'is-active': editor.isActive('heading', { level: 3 }) }"
                >
                H3
                </button>
                <button
                @click="editor.chain().focus().toggleBulletList().run()"
                :class="{ 'is-active': editor.isActive('bulletList') }"
                >
                Bullet list
                </button>
            </div>
        </floating-menu>

        <editor-content :editor="editor" />
    </client-only>
</template>

<script>
import { findParentNode, posToDOMRect } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import { Editor, EditorContent } from '@tiptap/vue-3'
import { BubbleMenu } from '@tiptap/vue-3/menus'
import { FloatingMenu } from '@tiptap/vue-3/menus'

export default {
  components: {
    EditorContent,
    BubbleMenu,
    FloatingMenu,
  },

  props: {
    modelValue: {
      type: String,
      default: '',
    },
  },

  emits: ['update:modelValue'],

  data() {
    return {
      editor: null,
    }
  },

  watch: {
    modelValue(value) {
      // HTML
      const isSame = this.editor.getHTML() === value

      // JSON
      // const isSame = JSON.stringify(this.editor.getJSON()) === JSON.stringify(value)

      if (isSame) {
        return
      }

      this.editor.commands.setContent(value)
    },
  },

  methods: {
    getListVirtualElement() {
      const editor = this.editor
      const parentNode = findParentNode(node => node.type.name === 'bulletList' || node.type.name === 'orderedList')(
        editor.state.selection,
      )
      if (parentNode) {
        const domRect = posToDOMRect(editor.view, parentNode.start, parentNode.start + parentNode.node.nodeSize)
        return {
          getBoundingClientRect: () => domRect,
          getClientRects: () => [domRect],
        }
      }
      return null
    },
    toggleListType() {
      const editor = this.editor
      const chain = editor.chain().focus()
      if (editor.isActive('bulletList')) {
        chain.toggleOrderedList()
      } else {
        chain.toggleBulletList()
      }
      chain.run()
    },
  },

  mounted() {
    this.editor = new Editor({
      extensions: [StarterKit],
      content: this.modelValue,
      onUpdate: () => {
        // HTML
        this.$emit('update:modelValue', this.editor.getHTML())

        // JSON
        // this.$emit('update:modelValue', this.editor.getJSON())
      },
    })
  },

  beforeUnmount() {
    this.editor.destroy()
  },
}
</script>

<style>
.bubble-menu {
  background-color: var(--white);
  border: 1px solid var(--gray-1);
  border-radius: 0.7rem;
  box-shadow: var(--shadow);
  display: flex;
  padding: 0.2rem;
}
.bubble-menu button {
    background-color: unset;
}
.bubble-menu button:hover {
      background-color: var(--gray-3);
    }

.bubble-menu button.is-active {
      background-color: var(--purple);
}
.bubble-menu button.is-active:hover {
        background-color: var(--purple-contrast);
      }
.floating-menu {
  display: flex;
  background-color: var(--gray-3);
  padding: 0.1rem;
  border-radius: 0.5rem;
}
.floating-menu button {
    background-color: unset;
    padding: 0.275rem 0.425rem;
    border-radius: 0.3rem;
}
.floating-menu button:hover {
      background-color: var(--gray-3);
    }

.floating-menu button.is-active {
      background-color: var(--white);
      color: var(--purple);
}
.floating-menu button.is-active      :hover {
        color: var(--purple-contrast);
      }
  

</style>