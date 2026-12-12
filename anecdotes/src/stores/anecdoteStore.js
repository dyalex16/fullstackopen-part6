
import { create } from 'zustand'
import anecdoteService from '../services/anecdote'

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes }))
    },
    vote: async (id) => {
      const anecdote = get().anecdotes.find(an => an.id === id)
      const updated = await anecdoteService.update(id, {...anecdote, votes: anecdote.votes + 1})
      set(state => ({
        anecdotes: state.anecdotes.map(an => an.id === id? updated : an)
      }))
    },
    add: async anec => {
      const newAnecDote = await anecdoteService.create(anec)
      set(
        state => ({ anecdotes: state.anecdotes.concat(newAnecDote) })
      )
    },
    setFilter: value => set(() => ({ filter: value })),
    remove: async id => {
      const deleted = await anecdoteService.remove(id)
      set(
        state => ({ 
          anecdotes: state.anecdotes.filter(an => an.id !== deleted.id) 
        })
      )
    }
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)

  if (filter === '') return anecdotes

  return anecdotes.filter(an => an.content.toLowerCase().includes(filter.toLowerCase()))
}

export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)