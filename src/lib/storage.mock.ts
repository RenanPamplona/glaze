export interface UploadResult {
  url: string
  path: string
}

// Placeholder look photo URLs for demo clients
export const PLACEHOLDER_LOOK_PHOTOS = [
  '/images/placeholder-look-1.jpg',
  '/images/placeholder-look-2.jpg',
  '/images/placeholder-look-3.jpg',
  '/images/placeholder-look-4.jpg',
  '/images/placeholder-look-5.jpg',
  '/images/placeholder-look-6.jpg',
]

export const mockStorage = {
  uploadFile: async (
    file: File | Buffer,
    path: string
  ): Promise<UploadResult> => {
    console.log(`[MOCK STORAGE] Upload: ${path}`)
    const fileName = typeof file === 'object' && 'name' in file ? (file as File).name : 'upload'
    console.log(`[MOCK STORAGE] File: ${fileName}`)
    // Return a consistent placeholder based on the path to make demo look realistic
    const index =
      path.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) %
      PLACEHOLDER_LOOK_PHOTOS.length
    return {
      url: PLACEHOLDER_LOOK_PHOTOS[index],
      path,
    }
  },

  deleteFile: async (path: string): Promise<void> => {
    console.log(`[MOCK STORAGE] Delete: ${path}`)
  },

  getPublicUrl: (path: string): string => {
    const index =
      path.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) %
      PLACEHOLDER_LOOK_PHOTOS.length
    return PLACEHOLDER_LOOK_PHOTOS[index]
  },
}
