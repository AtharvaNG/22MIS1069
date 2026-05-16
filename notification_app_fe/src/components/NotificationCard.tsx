import {
  Card,
  CardContent,
  Typography,
  Chip,
} from '@mui/material'

import { Notification } from '../types/notification'

interface Props {
  notification: Notification
  read: boolean
}

function NotificationCard({
  notification,
  read,
}: Props) {
  return (
    <Card
      sx={{
        marginBottom: 2,
        opacity: read ? 0.6 : 1,
      }}
    >
      <CardContent>
        <Typography variant="h6">
          {notification.message}
        </Typography>

        <Chip
          label={notification.type}
          sx={{ marginTop: 1 }}
        />

        <Typography sx={{ marginTop: 1 }}>
          {notification.timestamp}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default NotificationCard