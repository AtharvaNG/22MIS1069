import axios from 'axios'

const LOG_API = 'http://20.244.56.144/evaluation-service/logs'

const token = ''

type Stack = 'frontend'

type Level =
  | 'debug'
  | 'info'
  | 'warn'
  | 'error'
  | 'fatal'

type Package =
  | 'api'
  | 'component'
  | 'hook'
  | 'page'
  | 'state'
  | 'style'
  | 'auth'
  | 'config'
  | 'middleware'
  | 'utils'

export const Log = async (
  stack: Stack,
  level: Level,
  pkg: Package,
  message: string
) => {
  try {
    await axios.post(
      LOG_API,
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
  } catch (error) {
    
  }
}