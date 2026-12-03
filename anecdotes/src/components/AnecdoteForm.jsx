import { useAnecdoteActions } from "../store";

const AnecdoteForm = () => {
    const { add } = useAnecdoteActions()

    const addNew = (e) => {
        e.preventDefault()
        const content = e.target.new.value
        add(content)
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