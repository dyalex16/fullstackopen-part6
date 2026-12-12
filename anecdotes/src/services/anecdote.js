const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
    const res = await fetch(baseUrl)

    if (!res.ok) {
        throw new Error('failed to fetch anecdotes')
    }

    return await res.json()
}

const create = async (content) => {
    const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, votes: 0 }),
    }
    const res = await fetch(baseUrl, options)

    if(!res.ok) {
        throw new Error('failed to create anecdote')
    }

    return await res.json()
}

const update = async (id, anec) => {
    const options = {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(anec)
    }
    const res = await fetch(`${baseUrl}/${id}`, options)

    if (!res.ok) {
        throw new Error('update failed')
    }

    return await res.json()
}

const remove = async (id) => {
    const options = {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    }
    const res = await fetch(`${baseUrl}/${id}`, options)

    if (!res.ok) {
        throw new Error('delete operation failed')
    }

    return await res.json()
}

export default { getAll, create, update, remove }