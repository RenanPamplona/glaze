import { createClient } from '@supabase/supabase-js'
import type { UploadResult } from './storage.mock'

let _supabase: ReturnType<typeof createClient> | null = null
function getStorage() {
  if (!_supabase) {
    _supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'http://placeholder',
      process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'placeholder'
    )
  }
  return _supabase
}

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET ?? 'glaze-uploads'

export const realStorage = {
  uploadFile: async (file: File | Buffer, path: string): Promise<UploadResult> => {
    const { error } = await getStorage().storage.from(BUCKET).upload(path, file, {
      upsert: true,
      contentType: file instanceof File ? file.type : 'application/octet-stream',
    })

    if (error) throw new Error(`Storage upload failed: ${error.message}`)

    const { data } = getStorage().storage.from(BUCKET).getPublicUrl(path)
    return { url: data.publicUrl, path }
  },

  deleteFile: async (path: string): Promise<void> => {
    const { error } = await getStorage().storage.from(BUCKET).remove([path])
    if (error) throw new Error(`Storage delete failed: ${error.message}`)
  },

  getPublicUrl: (path: string): string => {
    const { data } = getStorage().storage.from(BUCKET).getPublicUrl(path)
    return data.publicUrl
  },
}
