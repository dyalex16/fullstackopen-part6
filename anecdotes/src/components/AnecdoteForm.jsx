import { useAnecdoteActions } from "../stores/anecdoteStore";
import { useNotificationActions } from "../stores/notificationStore";

const AnecdoteForm = () => {
    const { add } = useAnecdoteActions()
    const { notify } = useNotificationActions()

    const addNew = (e) => {
        e.preventDefault()
        const content = e.target.new.value
        add(content)
        notify(`You added'${content}'`)
        e.target.reset()
    }
    
    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={addNew}>
                <div>
                <input name="new" />
                </div>
                <button>create</button>
            </form>
        </div>
    )
}

export default AnecdoteForm