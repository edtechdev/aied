import { enabled, did } from '../lib/standardSite';
import { standardContent } from '../lib/standardContent';

// Only public, already rendered metadata. The publisher checks the exact build
// digest before authenticating so a cached or superseded deploy cannot be sent.
export async function GET() {
  return Response.json(enabled ? { did, entries: (await standardContent()).entries } : { enabled: false });
}
