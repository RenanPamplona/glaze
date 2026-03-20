import { mockStorage } from './storage.mock'
import { realStorage } from './storage.real'

const isMock = process.env.NEXT_PUBLIC_MOCK_SERVICES === 'true'
const provider = isMock ? mockStorage : realStorage

export const uploadFile = provider.uploadFile
export const deleteFile = provider.deleteFile
export const getPublicUrl = provider.getPublicUrl

export type { UploadResult } from './storage.mock'
