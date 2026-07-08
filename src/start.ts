import { createStart } from '@tanstack/react-start'
import { logMiddleware } from './server/log/middleware'

export const startInstance = createStart(() => {
    return {
        requestMiddleware: [logMiddleware],
    }
})