const FormTarefa = {
  // emits: avisa quais eventos este componente envia para o App.js
  emits: ['adicionar'],

  data() {
    return {
      nome: '',
      erro: ''
    }
  },

  methods: {
    enviar() {
      const texto = this.nome.trim()

      if (texto === '') {
        this.erro = 'Digite o nome da tarefa.'
        return
      }

      this.erro = ''
      this.$emit('adicionar', texto) // envia o texto para o App.js
      this.nome = ''                 // limpa o campo
    }
  },

  template: `
    <form class="form" @submit.prevent="enviar">
      <div class="linha">
        <input
          type="text"
          v-model="nome"
          placeholder="Ex.: Organizar apresentação Vue.js"
        />
        <button type="submit">Adicionar</button>
      </div>

      <p v-if="erro" class="erro">{{ erro }}</p>
    </form>
  `
}
