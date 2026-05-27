import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from 'react'
  
interface CounterContextValue {
    count: number
    increment: () => void
    decrement: () => void
    reset: () => void
}
  
const CounterContext = createContext<CounterContextValue | null>(null)
  
interface CounterProviderProps {
    children: ReactNode
}
  
export function CounterProvider({ children }: CounterProviderProps) {
    const [count, setCount] = useState<number>(0)
  
    const increment = useCallback(() => setCount((prev) => prev + 1), [])
    const decrement = useCallback(() => setCount((prev) => prev - 1), [])
    const reset = useCallback(() => setCount(0), [])
  
    return (
      <CounterContext.Provider value={{ count, increment, decrement, reset }}>
        {children}
      </CounterContext.Provider>
    )
}
  
export function useCounter(): CounterContextValue {
    const ctx = useContext(CounterContext)
    if (!ctx) {
      throw new Error('useCounter must be used within a CounterProvider')
    }
    return ctx
}