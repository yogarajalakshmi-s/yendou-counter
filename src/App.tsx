import { Box, Text } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { Counter } from './components/Counter'

const MotionBox = motion(Box)

export function App() {
  return (
    <Box
      minH="100vh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      bg="#1A1B22"
      position="relative"
      overflow="hidden"
    >
      {/* Grid background */}
      <Box
        position="absolute"
        inset={0}
        opacity={0.035}
        backgroundImage="linear-gradient(#74C898 1px, transparent 1px), linear-gradient(90deg, #74C898 1px, transparent 1px)"
        backgroundSize="40px 40px"
        pointerEvents="none"
      />

      {/* Title with animated pulse dot */}
      <MotionBox
        display="flex"
        alignItems="center"
        gap={2}
        mb={6}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {/* Pulse dot */}
        <Box position="relative" width="8px" height="8px">
        {/* Ping ring */}
        <motion.div
            style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            backgroundColor: '#74C898',
            opacity: 0.4,
            }}
            animate={{ scale: [1, 2.2], opacity: [0.4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
        />
        {/* Solid dot */}
        <Box
            position="absolute"
            inset={0}
            borderRadius="full"
            bg="#74C898"
        />
        </Box>

        <Text
          fontFamily="'DM Sans', sans-serif"
          fontSize="xs"
          fontWeight="600"
          letterSpacing="0.12em"
          textTransform="uppercase"
          color="whiteAlpha.400"
        >
          Yendou Counter
        </Text>
      </MotionBox>

      <Counter />
    </Box>
  )
}