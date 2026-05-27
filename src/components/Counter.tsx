import { Box, Button, Text, useToast, Tooltip } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { useCounter } from '../hooks/useCounter'
import { CounterToast } from './CounterToast'

const MotionText = motion(Text)
const TOAST_ID = 'counter-increment'

export function Counter() {
  const { count, increment, decrement, reset } = useCounter()
  const toast = useToast()

  const showToast = (nextCount: number, action: 'increment' | 'decrement' | 'reset') => {
    const label =
      action === 'reset'
        ? 'Reset'
        : action === 'decrement'
        ? 'Decremented'
        : 'Incremented'

    const render = () => (
      <AnimatePresence>
        <CounterToast count={nextCount} label={label} />
      </AnimatePresence>
    )

    if (toast.isActive(TOAST_ID)) {
      toast.update(TOAST_ID, { duration: 2500, render })
    } else {
      toast({ id: TOAST_ID, position: 'bottom-right', duration: 2500, isClosable: false, render })
    }
  }

  const handleIncrement = () => { increment(); showToast(count + 1, 'increment') }
  const handleDecrement = () => { decrement(); showToast(count - 1, 'decrement') }
  const handleReset = () => { reset(); showToast(0, 'reset') }

  // Keyboard support
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      if (e.key === '+' || e.key === '=') handleIncrement()
      if (e.key === '-') handleDecrement()
      if (e.key === 'r' || e.key === 'R') handleReset()
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [count])

  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={4}>
      <Box display="flex" alignItems="center" gap={3}>
        <Text
          fontFamily="'DM Mono', monospace"
          fontSize="sm"
          color="whiteAlpha.700"
          letterSpacing="0.02em"
        >
          Current count
        </Text>

        <Box
          position="relative"
          overflow="hidden"
          height="20px"
          minW={`${String(Math.abs(count)).length + (count < 0 ? 1 : 0)}ch`}
          display="flex"
          alignItems="center"
        >
          <AnimatePresence mode="popLayout">
            <MotionText
              key={count}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              fontFamily="'DM Mono', monospace"
              fontSize="sm"
              fontWeight="500"
              color={count < 0 ? '#FF6B6B' : 'white'}
              position="absolute"
            >
              {count}
            </MotionText>
          </AnimatePresence>
        </Box>

        <Tooltip label="or press -" placement="top" hasArrow openDelay={300}>
          <Button
            onClick={handleDecrement}
            size="sm"
            variant="outline"
            borderColor="whiteAlpha.300"
            color="white"
            _hover={{ borderColor: '#FF6B6B', color: '#FF6B6B' }}
            _active={{ transform: 'scale(0.95)' }}
            _focus={{ boxShadow: '0 0 0 2px #FF6B6B' }}
            fontFamily="'DM Mono', monospace"
            fontWeight="500"
            transition="all 0.15s ease"
          >
            -1
          </Button>
        </Tooltip>

        <Tooltip label="or press +" placement="top" hasArrow openDelay={300}>
          <Button
            onClick={handleIncrement}
            size="sm"
            variant="outline"
            borderColor="whiteAlpha.300"
            color="white"
            _hover={{ borderColor: '#74C898', color: '#74C898' }}
            _active={{ transform: 'scale(0.95)' }}
            _focus={{ boxShadow: '0 0 0 2px #74C898' }}
            fontFamily="'DM Mono', monospace"
            fontWeight="500"
            transition="all 0.15s ease"
          >
            +1
          </Button>
        </Tooltip>

        <Tooltip label="or press R" placement="top" hasArrow openDelay={300}>
          <Button
            onClick={handleReset}
            size="sm"
            variant="ghost"
            color="whiteAlpha.400"
            _hover={{ color: 'whiteAlpha.700' }}
            _active={{ transform: 'scale(0.95)' }}
            fontFamily="'DM Mono', monospace"
            fontWeight="400"
            fontSize="xs"
            transition="all 0.15s ease"
          >
            reset
          </Button>
        </Tooltip>
      </Box>

      {/* Keyboard hint */}
      <Text
        fontFamily="'DM Mono', monospace"
        fontSize="10px"
        color="whiteAlpha.300"
        letterSpacing="0.08em"
      >
        tip: use + − r keys
      </Text>
    </Box>
  )
}
