import * as migration_20261208_112950 from './20261208_112950';
import * as migration_20261208_164730_blob_references from './20261208_164730_blob_references';
import * as migration_20261209_190000_recruiter_role from './20261209_190000_recruiter_role';

export const migrations = [
  {
    up: migration_20261208_112950.up,
    down: migration_20261208_112950.down,
    name: '20261208_112950',
  },
  {
    up: migration_20261208_164730_blob_references.up,
    down: migration_20261208_164730_blob_references.down,
    name: '20261208_164730_blob_references'
  },
  {
    up: migration_20261209_190000_recruiter_role.up,
    down: migration_20261209_190000_recruiter_role.down,
    name: '20261209_190000_recruiter_role'
  },
];
