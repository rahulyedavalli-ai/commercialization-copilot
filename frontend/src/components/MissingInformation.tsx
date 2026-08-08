import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import { Alert, AlertTitle, List, ListItem, ListItemText } from '@mui/material';

export function MissingInformation({ items }: { items: string[] }) {
  return (
    <Alert severity="warning" icon={<ErrorOutlineRounded />} sx={{ alignItems: 'flex-start' }}>
      <AlertTitle>What we still need to learn</AlertTitle>
      <List dense disablePadding>
        {items.map((item) => (
          <ListItem key={item} disableGutters sx={{ py: 0.15 }}>
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>
    </Alert>
  );
}
