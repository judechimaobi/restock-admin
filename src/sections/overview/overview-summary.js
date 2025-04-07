import PropTypes from 'prop-types';
import { Card, Stack, Typography } from '@mui/material';

export const OverviewSummary = (props) => {
  const { icon, label, desc, value } = props;

  return (
    <Card>
      <Stack
        alignItems="center"
        direction="row"
        spacing={2}
        sx={{ p: 2 }}
      >
        {icon}
        <div>
          <Typography
            color="text.secondary"
            variant="overline"
          >
            {label}
          </Typography>
          {desc && 
          <Typography
            color="text.secondary"
            variant="body2"
            fontSize={10}
            lineHeight={0}
            marginBottom={2}
          >
            {desc}
          </Typography>}
          <Typography variant="h6">
            {value}
          </Typography>
        </div>
      </Stack>
    </Card>
  );
};

OverviewSummary.propTypes = {
  icon: PropTypes.node,
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};
