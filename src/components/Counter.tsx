import { Box, Button, Text, useToast } from '@chakra-ui/react'
import { AnimatePresence } from 'framer-motion'
import { useCounter } from '../hooks/useCounter'
import { CounterToast } from './CounterToast'

const TOAST_ID = 'counter-increment'

export function Counter() {
  const { count, increment } = useCounter()
  const toast = useToast()

  const handleIncrement = () => {
    increment()

    const nextCount = count + 1

    if (toast.isActive(TOAST_ID)) {
      toast.update(TOAST_ID, {
        duration: 2500,
        render: () => (
          <AnimatePresence>
            <CounterToast count={nextCount} />
          </AnimatePresence>
        ),
      })
    } else {
      toast({
        id: TOAST_ID,
        position: 'bottom-right',
        duration: 2500,
        isClosable: false,
        render: () => (
          <AnimatePresence>
            <CounterToast count={nextCount} />
          </AnimatePresence>
        ),
      })
    }
  }

  return (
    <Box display="flex" alignItems="center" gap={3}>
      <Text
        fontFamily="'DM Mono', monospace"
        fontSize="sm"
        color="whiteAlpha.700"
        letterSpacing="0.02em"
      >
        Current count
      </Text>
      <Text
        fontFamily="'DM Mono', monospace"
        fontSize="sm"
        fontWeight="500"
        color="white"
        minW="2ch"
      >
        {count}
      </Text>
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
    </Box>
  )
}
