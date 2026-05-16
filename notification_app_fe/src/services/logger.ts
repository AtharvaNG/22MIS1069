import axios from 'axios'

const LOG_API = 'http://4.224.186.213/evaluation-service/logs'

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhdGhhcnZhZ2hvbGFwMjA1QGdtYWlsLmNvbSIsImV4cCI6MTc3ODkzMzgzMCwiaWF0IjoxNzc4OTMyOTMwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNjQ5MGY5MGEtYTY0Ny00ZTMzLWE4NzctODg4MWVmMzFiZWE4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYXRoYXJ2YSBuaXRpbiBnaG9sYXAiLCJzdWIiOiIzZDhjMzZmOC1kYTJiLTQwMTMtYTljNS03NTdhYWYxYTkyM2UifSwiZW1haWwiOiJhdGhhcnZhZ2hvbGFwMjA1QGdtYWlsLmNvbSIsIm5hbWUiOiJhdGhhcnZhIG5pdGluIGdob2xhcCIsInJvbGxObyI6IjIybWlzMTA2OSIsImFjY2Vzc0NvZGUiOiJTZkZ1V2ciLCJjbGllbnRJRCI6IjNkOGMzNmY4LWRhMmItNDAxMy1hOWM1LTc1N2FhZjFhOTIzZSIsImNsaWVudFNlY3JldCI6IkVhVHN3Z1R4TmtxYVVxbUQifQ.A7bZDUmDk5XHQ5OXcA9xNTRntXQmkT3n9J6O33nroP8'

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