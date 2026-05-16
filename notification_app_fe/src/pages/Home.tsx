import {
  Container,
  Typography,
  CircularProgress,
  Pagination,
} from '@mui/material'

import { useEffect, useState } from 'react'

import { fetchNotifications } from '../api/notificationApi'

import { Notification } from '../types/notification'

import NotificationCard from '../components/NotificationCard'

import FilterBar from '../components/FilterBar'

import { Log } from '../services/logger'

function Home() {
  const [notifications, setNotifications] =
    useState<Notification[]>([])

  const [loading, setLoading] =
    useState(false)

  const [page, setPage] = useState(1)

  const [filter, setFilter] =
    useState('All')

  const [readNotifications, setReadNotifications] =
    useState<string[]>([])

  const limit = 10

  const loadNotifications = async () => {
    try {
      setLoading(true)

    //   await Log(
    //     'frontend',
    //     'info',
    //     'api',
    //     'Fetching notifications'
    //   )

      const data =
        await fetchNotifications(
          page,
          limit,
          filter
        )

      setNotifications(data)

    //   await Log(
    //     'frontend',
    //     'info',
    //     'state',
    //     'Notifications loaded successfully'
    //   )
    } catch {
    //   await Log(
    //     'frontend',
    //     'error',
    //     'api',
    //     'Failed to fetch notifications'
    //   )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNotifications()
  }, [page, filter])

  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography
        variant="h4"
        sx={{ marginBottom: 3 }}
      >
        Campus Notification System
      </Typography>

      <FilterBar
        value={filter}
        onChange={setFilter}
      />

      {loading ? (
        <CircularProgress />
      ) : (
        <>
          {notifications.map(
            (notification) => (
              <div
                key={notification.ID}
                onClick={() =>
                  setReadNotifications(
                    (prev) => [
                      ...prev,
                      notification.ID,
                    ]
                  )
                }
              >
                <NotificationCard
                  notification={
                    notification
                  }
                  read={readNotifications.includes(
                    notification.ID
                  )}
                />
              </div>
            )
          )}

          <Pagination
            count={10}
            page={page}
            onChange={(_, value) =>
              setPage(value)
            }
            sx={{ marginTop: 3 }}
          />
        </>
      )}
    </Container>
  )
}

export default Home