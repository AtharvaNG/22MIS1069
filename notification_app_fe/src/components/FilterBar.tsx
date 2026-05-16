import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'

interface Props {
  value: string
  onChange: (value: string) => void
}

function FilterBar({
  value,
  onChange,
}: Props) {
  return (
    <FormControl
      fullWidth
      sx={{ marginBottom: 3 }}
    >
      <InputLabel>
        Filter Notifications
      </InputLabel>

      <Select
        value={value}
        label="Filter Notifications"
        onChange={(e) =>
          onChange(e.target.value)
        }
      >
        <MenuItem value="All">
          All
        </MenuItem>

        <MenuItem value="Event">
          Event
        </MenuItem>

        <MenuItem value="Result">
          Result
        </MenuItem>

        <MenuItem value="Placement">
          Placement
        </MenuItem>
      </Select>
    </FormControl>
  )
}

export default FilterBar