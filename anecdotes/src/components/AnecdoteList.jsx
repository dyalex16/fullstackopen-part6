import { useAnecdotes, useAnecdoteActions } from "../stores/anecdoteStore"
import { useNotificationActions } from "../stores/notificationStore"

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const { vote, remove } = useAnecdoteActions()
  const { notify } = useNotificationActions()

  const anecdotesToShow = anecdotes.toSorted((a, b) => b.votes - a.votes)

  const handleVote = (anecdote) => {
    vote(anecdote.id)
    notify(`You voted '${anecdote.content}'`)
  } 

  const handleDelete = (anecdote) => {
    if (anecdote.votes === 0 ){
        remove(anecdote.id)
        notify(`You deleted '${anecdote.content}'`)  
    } else {
        notify(`'${anecdote.content}' has more than one vote. Cannot delete!`)
    }
  }
  
    return (
        <div>
            <h2>Anecdotes</h2>
            {anecdotesToShow.map((anecdote) => (
                <div key={anecdote.id} style={{ marginBottom: '16px' }}>
                <div>{anecdote.content}</div>
                <div>
                    has {anecdote.votes} {anecdote.votes === 1? 'vote' : 'votes' }
                </div>
                <div>
                    <button onClick={() => handleVote(anecdote)}>vote</button>
                    <button onClick={() => handleDelete(anecdote)}>delete</button>
                </div>
                </div>
            ))}
        </div>
    )
}

export default AnecdoteList