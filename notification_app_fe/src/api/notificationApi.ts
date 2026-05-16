import { api } from './axios'
import { Notification } from '../types/notification'

export const fetchNotifications = async (
  page: number,
  limit: number,
  type: string
): Promise<Notification[]> => {
  const params: any = {
    page,
    limit,
  }

  if (type !== 'All') {
    params.notification_type = type
  }

  const response = await api.get(
    '/notifications',
    {
      params,
    }
  )
  console.log(response.data)
  //alert(JSON.stringify(response.data))
  return response.data.notifications
}