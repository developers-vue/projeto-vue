const App = {
  components: { FormTarefa, ListaTarefas },

  data() {
    return {
      tarefas: [],
      proximoId: 1
    }
  },

  computed: {
    total() {
      return this.tarefas.length
    },
    concluidas() {
      return this.tarefas.filter(tarefa => tarefa.concluida).length
    },
    pendentes() {
      return this.tarefas.filter(tarefa => !tarefa.concluida).length
    }
  },

  methods: {
    adicionarTarefa(nome) {
      this.tarefas.push({
        id: this.proximoId,
        nome: nome,
        concluida: false
      })
      this.proximoId++
    },

    alternarTarefa(id) {
      const tarefa = this.tarefas.find(item => item.id === id)
      tarefa.concluida = !tarefa.concluida
    },

    excluirTarefa(id) {
      this.tarefas = this.tarefas.filter(item => item.id !== id)
    }
  }
}
