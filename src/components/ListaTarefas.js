const ListaTarefas = {
  // props: dados que o componente RECEBE do App.js
  props: {
    tarefas: {
      type: Array,
      required: true
    }
  },

  // emits: eventos que o componente ENVIA para o App.js
  emits: ['alternar', 'excluir'],

  template: `
    <p v-if="tarefas.length === 0" class="vazio">
      Nenhuma tarefa por aqui. Adicione sua primeira tarefa!
    </p>

    <ul v-else class="lista">
      <li
        v-for="tarefa in tarefas"
        :key="tarefa.id"
        class="item"
        :class="{ concluida: tarefa.concluida }"
      >
        <div class="info">
          <span class="nome">{{ tarefa.nome }}</span>
          <span
            class="status"
            :class="tarefa.concluida ? 'status-ok' : 'status-pendente'"
          >
            {{ tarefa.concluida ? 'Concluída' : 'Pendente' }}
          </span>
        </div>

        <div class="acoes">
          <button class="btn-concluir" @click="$emit('alternar', tarefa.id)">
            {{ tarefa.concluida ? 'Desfazer' : 'Concluir' }}
          </button>
          <button class="btn-excluir" @click="$emit('excluir', tarefa.id)">
            Excluir
          </button>
        </div>
      </li>
    </ul>
  `
}
