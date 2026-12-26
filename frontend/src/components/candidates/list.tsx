import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import React from 'react';
import { Link, useSearchParams } from 'react-router';
import { LoadError } from '@/components/ui/load-error';
import { useCandidates } from '@/hooks/use-candidates';

export function CandidateList() {
  const [params, setParams] = useSearchParams();
  const search = params.get('search') ?? '';
  const { data, error, refetch } = useCandidates(React.useDeferredValue(search.trim()));

  return (
    <Stack spacing={3}>
      <Typography variant="h1">Candidates</Typography>
      <TextField
        type="search"
        label="Search by name, role or summary"
        value={search}
        onChange={({ target }) => {
          setParams(target.value === '' ? {} : { search: target.value }, { replace: true });
        }}
        fullWidth
      />
      {error !== null && <LoadError message={error.message} onRetry={() => void refetch()} />}
      {data === undefined && error === null && <Skeleton variant="rounded" height={320} />}
      {data?.length === 0 && (
        <Typography color="textSecondary">No candidates match “{search}”.</Typography>
      )}
      {data !== undefined && data.length > 0 && (
        <Paper variant="outlined">
          <List disablePadding sx={{ '& > :last-child': { borderBottom: 0 } }}>
            {data.map(({ id, name, role, summary }) => (
              <ListItem key={id} disablePadding divider>
                <ListItemButton component={Link} to={`/candidates/${id}`}>
                  <ListItemText
                    primary={name}
                    secondary={`${role} · ${summary === '' ? 'No summary yet' : summary}`}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Stack>
  );
}
