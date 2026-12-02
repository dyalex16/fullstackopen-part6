import { create } from "zustand"
import { useShallow } from "zustand/react/shallow"

const useCounterStore = create(set => ({
    good: 0,
    neutral: 0,
    bad: 0,
    all: 0,
    average: 0,
    positive: 0,
    points: 0,
    actions: {
        increaseGood: () => set(state => ({ 
            good: state.good + 1,
            all: state.all + 1,
            points: state.points + 1,
            average: (state.points + 1) / (state.all + 1),
            positive: ((state.good + 1) / (state.all + 1)) * 100
        })),
        increaseNeutral: () => set(state => ({ 
            neutral: state.neutral + 1,
            all: state.all + 1,
            points: state.points,
            average: state.points / (state.all + 1),
            positive: (state.good / (state.all + 1)) * 100
        })),
        increaseBad: () => set(state => ({ 
            bad: state.bad + 1,
            all: state.all + 1,
            points: state.points - 1,
            average: (state.points - 1) / (state.all + 1),
            positive: (state.good / (state.all + 1)) * 100
        })),
    }
    
}))

export const useButtons = () => useCounterStore(state => state.actions)
export const useStats = () => useCounterStore( 
    useShallow((state) => ({
        good: state.good,
        neutral: state.neutral,
        bad: state.bad,
        all: state.all,
        average: state.average,
        positive: state.positive,
    }))
)