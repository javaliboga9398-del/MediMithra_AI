import { useOutletContext } from 'react-router-dom'
import type { Dispatch, SetStateAction } from 'react'
import type { Journey } from '@/types/account'
import type { Copy } from './copy'

export function useJourney() {
  return useOutletContext<{ flow: Journey; update: Dispatch<SetStateAction<Journey>>; t: Copy }>()
}
