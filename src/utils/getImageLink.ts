export const getImageLink = (url: string): string => `${import.meta.env.VITE_SERVER_NAME}${url}`

export const getCarouselImageLink = (filename: string): string => `${import.meta.env.VITE_SERVER_NAME}/uploads/${filename}`