import app from './src/app.js'
import serverless from 'serverless-http'

const appHandler = serverless(app, { provider: 'aws' })

export const handler = async (event, context) => {
  const tmp = await appHandler(event, context)
  console.log('tmp', tmp)
  return tmp
}
