import { Box, Link, Skeleton, Stack, Typography } from '@mui/material';
import React from 'react';
import { Link as RouterLink, useParams } from 'react-router';
import { ApplicationsSection } from '@/components/candidates/applications-section';
import { OpeningsSection } from '@/components/candidates/openings-section';
import { SummarySection } from '@/components/candidates/summary-section';
import { LoadError } from '@/components/ui/load-error';
import { useCandidateProfile } from '@/hooks/use-candidates';

interface State {
  readonly editingSummary: boolean;
}

type Action = { readonly type: 'editor.open' } | { readonly type: 'editor.close' };

const defaultState: State = { editingSummary: false };

function reducer(_state: State, action: Action): State {
  return { editingSummary: action.type === 'editor.open' };
}

/**
 * Everything a recruiter needs about one candidate on one screen: summary, applications, and
 * every opening with its answer. The summary editor's state lives here because a blocked
 * "present" also opens it.
 *
 * @author Daniel Fernando La Rotta Peña
 * @version 2026-12-25
 * @since 1.0.0
 */
export function CandidateProfileView() {
  const { id = '' } = useParams();
  const { data, error, refetch } = useCandidateProfile(id);
  const [{ editingSummary }, dispatch] = React.useReducer(reducer, defaultState);
  const openEditor = (): void => {
    dispatch({ type: 'editor.open' });
  };

  return (
    <Stack spacing={3}>
      <Link component={RouterLink} to="/" sx={{ alignSelf: 'flex-start' }}>
        ← All candidates
      </Link>
      {error !== null && <LoadError message={error.message} onRetry={() => void refetch()} />}
      {data === undefined && error === null && <Skeleton variant="rounded" height={480} />}
      {data !== undefined && (
        <>
          <Box>
            <Typography variant="h1">{data.candidate.name}</Typography>
            <Typography color="textSecondary">{data.candidate.role}</Typography>
          </Box>
          <SummarySection
            candidate={data.candidate}
            editing={editingSummary}
            onEdit={openEditor}
            onClose={() => {
              dispatch({ type: 'editor.close' });
            }}
          />
          <Box
            sx={{
              display: 'grid',
              gap: 3,
              alignItems: 'start',
              gridTemplateColumns: { md: '1fr 1fr' },
            }}
          >
            <OpeningsSection candidate={data.candidate} openings={data.openings} />
            <ApplicationsSection applications={data.applications} onEditSummary={openEditor} />
          </Box>
        </>
      )}
    </Stack>
  );
}
