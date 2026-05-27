import { Box, Flex, Text } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { CheckCircleIcon } from './CheckCircleIcon'

const MotionBox = motion(Box)

interface CounterToastProps {
  count: number
}

export function CounterToast({ count }: CounterToastProps) {
  return (
    <MotionBox
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      position="relative"
      display="flex"
      flexDirection="row"
      alignItems="center"
      padding="12px 20px 12px 16px"
      gap="8px"
      background="radial-gradient(53.57% 282.15% at 2.14% 50%, rgba(116, 200, 152, 0.15) 0%, rgba(116, 200, 152, 0.03) 100%), #46474F"
      boxShadow="0px 0px 0px 1px rgba(40,41,50,0.04), 0px 2px 2px -1px rgba(40,41,50,0.04), 0px 4px 4px -2px rgba(40,41,50,0.04), 0px 8px 8px -4px rgba(40,41,50,0.06), 0px 16px 32px rgba(40,41,50,0.06)"
      borderRadius="8px"
      _before={{
        content: '""',
        position: 'absolute',
        inset: 0,
        borderRadius: '8px',
        padding: '1px',
        background:
          'linear-gradient(180deg, rgba(116,200,152,0.65) 0%, rgba(116,200,152,0.1) 100%)',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        pointerEvents: 'none',
      }}
      minWidth="220px"
    >
      <CheckCircleIcon />
      <Flex flexDirection="column" gap="1px">
        <Text
          fontFamily="'DM Sans', sans-serif"
          fontWeight={600}
          fontSize="14px"
          lineHeight="18px"
          color="#FFFFFF"
        >
          Incremented
        </Text>
        <Text
          fontFamily="'DM Sans', sans-serif"
          fontWeight={400}
          fontSize="14px"
          lineHeight="18px"
          color="rgba(255,255,255,0.65)"
        >
          Counter is now {count}
        </Text>
      </Flex>
    </MotionBox>
  )
}