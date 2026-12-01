import type { ReactNode } from 'react';

function AddressBlock({ children }: { children: ReactNode }) {
  return <span className="grid">{children}</span>;
}

function AddressLine({ children }: { children: ReactNode }) {
  return <span>{children}</span>;
}

export const studioAddress: ReactNode = (
  <AddressBlock>
    <AddressLine>Second-floor studio two blocks from Pioneer Courthouse Square</AddressLine>
    <AddressLine>Portland, OR 97205</AddressLine>
  </AddressBlock>
);
