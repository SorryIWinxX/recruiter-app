import { Box, Button, Container, Link, MenuItem, TextField } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router';
import { brandBackground } from '@/app/theme';
import { useRecruiter, useRecruiters } from '@/hooks/use-recruiter';
import { useResetSampleData } from '@/hooks/use-sample-data';

export function Layout() {
  const { recruiterId, select } = useRecruiter();
  const { data: recruiters = [] } = useRecruiters();
  const reset = useResetSampleData();

  return (
    <>
      <Box component="header" sx={{ background: brandBackground, borderBottom: 1, borderColor: 'divider' }}>
        <Container
          sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, py: 2 }}
        >
          <Link
            component={RouterLink}
            to="/"
            color="textPrimary"
            underline="hover"
            sx={{ fontWeight: 700, fontSize: '1.25rem', mr: 'auto' }}
          >
            Candidates
          </Link>
          <Button
            loading={reset.isPending}
            onClick={() => {
              reset.mutate(undefined);
            }}
          >
            Reset sample data
          </Button>
          <TextField
            select
            size="small"
            label="Recruiter"
            value={recruiterId}
            onChange={(event) => {
              select(event.target.value);
            }}
            sx={{ minWidth: 130 }}
          >
            {recruiters.map(({ id, name }) => (
              <MenuItem key={id} value={id}>
                {name}
              </MenuItem>
            ))}
          </TextField>
        </Container>
      </Box>
      <Container component="main" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </>
  );
}
